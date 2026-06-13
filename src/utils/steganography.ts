import {
  AES_GCM_TAG_LENGTH,
  HEADER_LENGTH,
  IV_LENGTH,
  MAGIC_TEXT,
  MODE_PROTECTED,
  MODE_STANDARD,
  PAYLOAD_VERSION,
  RGB_CHANNELS_PER_PIXEL,
  SALT_LENGTH
} from '../constants/app';
import { DecodeResult, EncodeMode, ParsedPayload, StegError } from '../types/steganography';
import { decodeUtf8, decryptText, encodeUtf8, encryptText } from './crypto';

const magicBytes = encodeUtf8(MAGIC_TEXT);

function modeToByte(mode: EncodeMode): number {
  return mode === 'protected' ? MODE_PROTECTED : MODE_STANDARD;
}

function byteToMode(value: number): EncodeMode {
  if (value === MODE_STANDARD) {
    return 'standard';
  }

  if (value === MODE_PROTECTED) {
    return 'protected';
  }

  throw new StegError('MALFORMED_PAYLOAD', 'The encoded payload uses an unknown mode.');
}

function getPayloadOverhead(mode: EncodeMode): number {
  return HEADER_LENGTH + (mode === 'protected' ? SALT_LENGTH + IV_LENGTH : 0);
}

export function getImageCapacityBytes(width: number, height: number): number {
  return Math.floor((width * height * RGB_CHANNELS_PER_PIXEL) / 8);
}

export function estimatePayloadBytes(message: string, mode: EncodeMode): number {
  const messageBytes = encodeUtf8(message).byteLength;
  const encryptedTagBytes = mode === 'protected' ? AES_GCM_TAG_LENGTH : 0;
  return getPayloadOverhead(mode) + messageBytes + encryptedTagBytes;
}

export async function createPayload(message: string, mode: EncodeMode, password: string): Promise<Uint8Array> {
  if (!message.trim()) {
    throw new StegError('EMPTY_MESSAGE', 'Enter a message before encoding.');
  }

  const payloadContent =
    mode === 'protected'
      ? await encryptText(message, password)
      : { cipherText: encodeUtf8(message), salt: undefined, iv: undefined };

  const payload = payloadContent.cipherText;
  if (payload.byteLength > 0xffffffff) {
    throw new StegError('MALFORMED_PAYLOAD', 'The message is too large to encode safely.');
  }

  const output = new Uint8Array(getPayloadOverhead(mode) + payload.byteLength);
  output.set(magicBytes, 0);
  output[4] = PAYLOAD_VERSION;
  output[5] = modeToByte(mode);

  const dataView = new DataView(output.buffer);
  dataView.setUint32(6, payload.byteLength, false);

  let offset = HEADER_LENGTH;
  if (mode === 'protected') {
    if (!payloadContent.salt || !payloadContent.iv) {
      throw new StegError('MALFORMED_PAYLOAD', 'Encrypted payload metadata is incomplete.');
    }

    output.set(payloadContent.salt, offset);
    offset += SALT_LENGTH;
    output.set(payloadContent.iv, offset);
    offset += IV_LENGTH;
  }

  output.set(payload, offset);
  return output;
}

function assertCapacity(imageData: ImageData, payloadByteLength: number): void {
  const capacity = getImageCapacityBytes(imageData.width, imageData.height);
  if (payloadByteLength > capacity) {
    throw new StegError(
      'CAPACITY_EXCEEDED',
      `This image can store ${capacity} bytes, but the payload needs ${payloadByteLength} bytes.`
    );
  }
}

export function encodePayloadIntoImage(imageData: ImageData, payload: Uint8Array): ImageData {
  assertCapacity(imageData, payload.byteLength);

  const encoded = new ImageData(new Uint8ClampedArray(imageData.data), imageData.width, imageData.height);
  const totalBits = payload.byteLength * 8;

  for (let bitIndex = 0; bitIndex < totalBits; bitIndex += 1) {
    const payloadByte = payload[Math.floor(bitIndex / 8)];
    const bit = (payloadByte >> (7 - (bitIndex % 8))) & 1;
    const pixelIndex = Math.floor(bitIndex / RGB_CHANNELS_PER_PIXEL);
    const channelOffset = bitIndex % RGB_CHANNELS_PER_PIXEL;
    const dataIndex = pixelIndex * 4 + channelOffset;
    encoded.data[dataIndex] = (encoded.data[dataIndex] & 0xfe) | bit;
  }

  return encoded;
}

function readBytesFromImage(imageData: ImageData, byteLength: number): Uint8Array {
  assertCapacity(imageData, byteLength);

  const bytes = new Uint8Array(byteLength);
  const totalBits = byteLength * 8;

  for (let bitIndex = 0; bitIndex < totalBits; bitIndex += 1) {
    const pixelIndex = Math.floor(bitIndex / RGB_CHANNELS_PER_PIXEL);
    const channelOffset = bitIndex % RGB_CHANNELS_PER_PIXEL;
    const dataIndex = pixelIndex * 4 + channelOffset;
    const bit = imageData.data[dataIndex] & 1;
    bytes[Math.floor(bitIndex / 8)] |= bit << (7 - (bitIndex % 8));
  }

  return bytes;
}

function parseHeader(header: Uint8Array): { mode: EncodeMode; payloadLength: number } {
  if (header.byteLength < HEADER_LENGTH || !magicBytes.every((byte, index) => header[index] === byte)) {
    throw new StegError('PAYLOAD_NOT_FOUND', 'No Hidden Pixel payload was found in this image.');
  }

  if (header[4] !== PAYLOAD_VERSION) {
    throw new StegError(
      'UNSUPPORTED_VERSION',
      `This image uses payload version ${header[4]}, but this app supports version ${PAYLOAD_VERSION}.`
    );
  }

  const mode = byteToMode(header[5]);
  const payloadLength = new DataView(header.buffer, header.byteOffset, header.byteLength).getUint32(6, false);

  if (payloadLength <= 0) {
    throw new StegError('MALFORMED_PAYLOAD', 'The encoded payload is empty or malformed.');
  }

  return { mode, payloadLength };
}

export function extractPayload(imageData: ImageData): ParsedPayload {
  const header = readBytesFromImage(imageData, HEADER_LENGTH);
  const { mode, payloadLength } = parseHeader(header);
  const totalLength = getPayloadOverhead(mode) + payloadLength;
  const capacity = getImageCapacityBytes(imageData.width, imageData.height);

  if (totalLength > capacity) {
    throw new StegError('MALFORMED_PAYLOAD', 'The payload length is larger than this image can contain.');
  }

  const bytes = readBytesFromImage(imageData, totalLength);
  let offset = HEADER_LENGTH;
  let salt: Uint8Array | undefined;
  let iv: Uint8Array | undefined;

  if (mode === 'protected') {
    salt = bytes.slice(offset, offset + SALT_LENGTH);
    offset += SALT_LENGTH;
    iv = bytes.slice(offset, offset + IV_LENGTH);
    offset += IV_LENGTH;

    if (salt.byteLength !== SALT_LENGTH || iv.byteLength !== IV_LENGTH) {
      throw new StegError('MALFORMED_PAYLOAD', 'The encrypted payload metadata is incomplete.');
    }
  }

  const payload = bytes.slice(offset, offset + payloadLength);
  if (payload.byteLength !== payloadLength) {
    throw new StegError('MALFORMED_PAYLOAD', 'The encoded payload ended unexpectedly.');
  }

  return { mode, payload, salt, iv };
}

export async function decodePayload(parsed: ParsedPayload, password: string): Promise<DecodeResult> {
  if (parsed.mode === 'standard') {
    return {
      mode: parsed.mode,
      message: decodeUtf8(parsed.payload)
    };
  }

  if (!parsed.salt || !parsed.iv) {
    throw new StegError('MALFORMED_PAYLOAD', 'The encrypted payload metadata is missing.');
  }

  return {
    mode: parsed.mode,
    message: await decryptText(parsed.payload, password, parsed.salt, parsed.iv)
  };
}

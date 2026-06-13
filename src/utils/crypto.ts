import { IV_LENGTH, PBKDF2_ITERATIONS, SALT_LENGTH } from '../constants/app';
import { StegError } from '../types/steganography';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

function ensureCrypto(): Crypto {
  if (!globalThis.crypto?.subtle) {
    throw new StegError(
      'CRYPTO_UNAVAILABLE',
      'Secure browser cryptography is not available in this environment.'
    );
  }

  return globalThis.crypto;
}

async function deriveKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const crypto = ensureCrypto();
  const baseKey = await crypto.subtle.importKey(
    'raw',
    toArrayBuffer(encoder.encode(password)),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: toArrayBuffer(salt),
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256'
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptText(
  message: string,
  password: string
): Promise<{ cipherText: Uint8Array; salt: Uint8Array; iv: Uint8Array }> {
  if (!password) {
    throw new StegError('PASSWORD_REQUIRED', 'Enter a password before encoding a protected message.');
  }

  const crypto = ensureCrypto();
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
  const key = await deriveKey(password, salt);
  const cipherBuffer = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: toArrayBuffer(iv) },
    key,
    toArrayBuffer(encoder.encode(message))
  );

  return {
    cipherText: new Uint8Array(cipherBuffer),
    salt,
    iv
  };
}

export async function decryptText(
  cipherText: Uint8Array,
  password: string,
  salt: Uint8Array,
  iv: Uint8Array
): Promise<string> {
  if (!password) {
    throw new StegError('PASSWORD_REQUIRED', 'This image contains a protected message. Enter its password.');
  }

  try {
    const crypto = ensureCrypto();
    const key = await deriveKey(password, salt);
    const plainBuffer = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: toArrayBuffer(iv) },
      key,
      toArrayBuffer(cipherText)
    );
    return decoder.decode(plainBuffer);
  } catch (error) {
    if (error instanceof StegError) {
      throw error;
    }

    throw new StegError(
      'INVALID_PASSWORD',
      'The password is incorrect, or the encrypted payload has been corrupted.'
    );
  }
}

export function encodeUtf8(value: string): Uint8Array {
  return encoder.encode(value);
}

export function decodeUtf8(value: Uint8Array): string {
  return decoder.decode(value);
}

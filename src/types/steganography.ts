export type EncodeMode = 'standard' | 'protected';
export type AppPage = 'home' | 'workspace' | 'learn' | 'security';

export type ToastKind = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  kind: ToastKind;
  title: string;
  description?: string;
}

export interface ImageDetails {
  file: File;
  url: string;
  width: number;
  height: number;
  size: number;
  imageData: ImageData;
}

export interface ParsedPayload {
  mode: EncodeMode;
  payload: Uint8Array;
  salt?: Uint8Array;
  iv?: Uint8Array;
}

export interface DecodeResult {
  mode: EncodeMode;
  message: string;
}

export type StegErrorCode =
  | 'INVALID_IMAGE'
  | 'INVALID_FILE'
  | 'EMPTY_MESSAGE'
  | 'CAPACITY_EXCEEDED'
  | 'PAYLOAD_NOT_FOUND'
  | 'UNSUPPORTED_VERSION'
  | 'MALFORMED_PAYLOAD'
  | 'PASSWORD_REQUIRED'
  | 'INVALID_PASSWORD'
  | 'CRYPTO_UNAVAILABLE';

export class StegError extends Error {
  constructor(
    public readonly code: StegErrorCode,
    message: string
  ) {
    super(message);
    this.name = 'StegError';
  }
}

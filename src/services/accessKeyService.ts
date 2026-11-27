import { AccessKeyRecord, AccessKeyStatus } from '../types';

const KEY_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const KEY_PATTERN = /^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
const ACTIVE_KEY_DIGEST =
  '3628113d73a12a140ce41cbb5a9f940c9cb4d869e60345daef17f03e27243c44';

export function isValidKeyFormat(key: string): boolean {
  return KEY_PATTERN.test(key.trim().toUpperCase());
}

export async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value.trim().toUpperCase());
  const hashBuffer = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function isActiveMasterKey(key: string): Promise<boolean> {
  const normalized = key.trim().toUpperCase();
  if (!isValidKeyFormat(normalized)) return false;
  const digest = await sha256Hex(normalized);
  return digest === ACTIVE_KEY_DIGEST;
}

export function generateUniqueAccessKey(existingKeys: AccessKeyRecord[]): string {
  const existingSet = new Set(existingKeys.map((k) => k.keyCode.toUpperCase()));
  let attempt = 0;

  while (attempt < 500) {
    const segments: string[] = [];
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);

    for (let s = 0; s < 4; s++) {
      let seg = '';
      for (let i = 0; i < 4; i++) {
        seg += KEY_CHARS[bytes[s * 4 + i] % KEY_CHARS.length];
      }
      segments.push(seg);
    }

    const candidate = segments.join('-');
    if (!existingSet.has(candidate)) {
      return candidate;
    }
    attempt++;
  }

  throw new Error('تعذر توليد مفتاح فريد، يرجى المحاولة مرة أخرى');
}

export function computeKeyStatus(record: AccessKeyRecord): AccessKeyStatus {
  if (record.status === 'revoked' || record.status === 'disabled') {
    return record.status;
  }
  if (new Date(record.expiresAt).getTime() <= Date.now()) {
    return 'expired';
  }
  return 'active';
}

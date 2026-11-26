/**
 * Cryptographic & Tokenization Utility for Aadhaar / ABHA Simulation
 * Adheres to UIDAI offline XML QR specification & ABDM tokenization logic
 */

// Verhoeff Algorithm multiplication and permutation tables
const dTable = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];

const pTable = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];

const invTable = [0, 4, 3, 2, 1, 5, 6, 7, 8, 9];

/**
 * Validates a 12-digit number against the Verhoeff algorithm used by UIDAI.
 */
export function validateVerhoeff(numStr: string): boolean {
  const clean = numStr.replace(/\D/g, '');
  if (clean.length !== 12) return false;

  let c = 0;
  const reversed = clean.split('').reverse().map(Number);
  for (let i = 0; i < reversed.length; i++) {
    c = dTable[c][pTable[i % 8][reversed[i]]];
  }
  return c === 0;
}

/**
 * Computes the Verhoeff check digit for an 11-digit prefix.
 */
export function generateVerhoeffCheckDigit(prefix11: string): string {
  const clean = prefix11.replace(/\D/g, '');
  let c = 0;
  const reversed = clean.split('').reverse().map(Number);
  for (let i = 0; i < reversed.length; i++) {
    c = dTable[c][pTable[(i + 1) % 8][reversed[i]]];
  }
  return invTable[c].toString();
}

/**
 * Masks 12-digit Aadhaar to UIDAI compliant format: XXXX-XXXX-1234
 */
export function maskAadhaar(aadhaar: string): string {
  const digits = aadhaar.replace(/\D/g, '');
  if (digits.length >= 4) {
    const last4 = digits.slice(-4);
    return `XXXX-XXXX-${last4}`;
  }
  return 'XXXX-XXXX-XXXX';
}

/**
 * Formats 12 digits with hyphens: 1234-5678-9012
 */
export function formatAadhaar(aadhaar: string): string {
  const digits = aadhaar.replace(/\D/g, '').slice(0, 12);
  const parts = [];
  for (let i = 0; i < digits.length; i += 4) {
    parts.push(digits.slice(i, i + 4));
  }
  return parts.join('-');
}

/**
 * Simple client-side pseudo SHA-256 for audit hash chaining
 */
export function computeBlockHash(data: string, prevHash: string): string {
  let hash = 0x811c9dc5;
  const combined = prevHash + ':' + data;
  for (let i = 0; i < combined.length; i++) {
    hash ^= combined.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  const hex = (hash >>> 0).toString(16).padStart(8, '0');
  
  // Create a 64-char simulated SHA-256 hex string
  let full = '';
  for (let j = 0; j < 8; j++) {
    const part = ((hash ^ (j * 0x9e3779b9)) >>> 0).toString(16).padStart(8, '0');
    full += part;
  }
  return full.slice(0, 64);
}

/**
 * Generates an ABDM Virtual Health Token (VHT) from raw Aadhaar
 * In real production, this is done by UIDAI AUA/KUA HSM module.
 */
export function generateVirtualHealthToken(rawAadhaar: string, abhaId: string): string {
  const hash = computeBlockHash(rawAadhaar, 'UIDAI_AUA_HSM_SALT_2026');
  return `VHT-${hash.slice(0, 16).toUpperCase()}-${abhaId.slice(-4)}`;
}

/**
 * Encodes UIDAI-style QR code payload string
 */
export function encodeSecureAadhaarQrPayload(patient: {
  maskedAadhaar: string;
  fullName: string;
  gender: string;
  dateOfBirth: string;
  abhaId: string;
  bloodGroup: string;
}): string {
  const payload = {
    ver: '2.0',
    type: 'UIDAI_ABDM_SECURE_QR',
    uid: patient.maskedAadhaar,
    n: patient.fullName,
    g: patient.gender,
    dob: patient.dateOfBirth,
    abha: patient.abhaId,
    bg: patient.bloodGroup,
    sig: 'MEYCIQC3Z8vH8n4...UIDAI_ECDSA_SHA256_VERIFIED',
    ts: Date.now()
  };
  return JSON.stringify(payload);
}

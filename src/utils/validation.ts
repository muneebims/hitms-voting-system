/**
 * HITMS Student ID Validation & Receipt Generator
 * Rules: Flexible alphanumeric Student IDs of 4–15 characters (e.g., 24BSCS001 or 1384021)
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  cleanId?: string;
}

export const STUDENT_ID_REGEX = /^[A-Za-z0-9]{4,15}$/;

export function validateStudentId(rawId: string): ValidationResult {
  const trimmed = (rawId || '').trim().toUpperCase();

  if (!trimmed) {
    return {
      isValid: false,
      error: 'Student ID cannot be empty. Please enter your HITMS Student ID.'
    };
  }

  if (trimmed.length < 4 || trimmed.length > 15) {
    return {
      isValid: false,
      error: `Invalid Student ID length (${trimmed.length} characters). HITMS Student ID must be 4–15 alphanumeric characters (e.g., 24BSCS001 or 1384021).`
    };
  }

  if (!STUDENT_ID_REGEX.test(trimmed)) {
    return {
      isValid: false,
      error: 'Invalid Student ID. ID must contain only letters and numbers (4–15 characters, e.g., 24BSCS001 or 1384021).'
    };
  }

  return {
    isValid: true,
    cleanId: trimmed
  };
}

export function maskStudentId(studentId: string): string {
  if (!studentId || studentId.length < 4) return studentId;
  if (studentId.length <= 5) {
    return `${studentId.substring(0, 1)}***${studentId.substring(studentId.length - 1)}`;
  }
  if (studentId.length <= 7) {
    return `${studentId.substring(0, 2)}***${studentId.substring(studentId.length - 2)}`;
  }
  return `${studentId.substring(0, 3)}****${studentId.substring(studentId.length - 3)}`;
}

export function generateReceiptCode(studentId: string, candidateId: string, voteNum: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let rand = '';
  for (let i = 0; i < 4; i++) {
    rand += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  let idHash = 0;
  for (let i = 0; i < studentId.length; i++) {
    idHash = (idHash * 31 + studentId.charCodeAt(i)) % 997;
  }
  const checksum = (idHash + voteNum * 17) % 997;

  const cleanCand = candidateId.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  const candCode = cleanCand.length >= 2 ? cleanCand.slice(-2) : (cleanCand || 'C1');
  return `HITMS-${candCode}-${rand}-${checksum.toString().padStart(3, '0')}`;
}

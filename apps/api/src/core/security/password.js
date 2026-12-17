import bcrypt from 'bcryptjs';

const ROUNDS = 12;

export const hashPassword = (plain) => bcrypt.hash(plain, ROUNDS);

export const verifyPassword = (plain, hash) => bcrypt.compare(plain, hash);

// Compared against when the email is unknown, so a failed login takes the
// same time whether or not the account exists.
let timingGuardHash;
export const getTimingGuardHash = async () =>
  (timingGuardHash ??= await hashPassword('ufit-timing-guard'));

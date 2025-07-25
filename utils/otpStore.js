// In-memory OTP store: { email: { otp: '123456', expiresAt: 1680000000 } }
const otpMap = new Map();

/**
 * Set OTP for an email with optional expiry (default: 5 minutes)
 * @param {string} email
 * @param {string} otp
 * @param {number} expiryInMs
 */
function set(email, otp, expiryInMs = 5 * 60 * 1000) {
  const expiresAt = Date.now() + expiryInMs;
  otpMap.set(email, { otp, expiresAt });
}

/**
 * Get OTP record for an email
 * @param {string} email
 * @returns {Object|null}
 */
function get(email) {
  const record = otpMap.get(email);
  if (!record) return null;

  // Check expiry
  if (Date.now() > record.expiresAt) {
    otpMap.delete(email); // Auto-clean expired OTP
    return null;
  }

  return record;
}

/**
 * Delete OTP for an email
 * @param {string} email
 */
function remove(email) {
  otpMap.delete(email);
}

/**
 * Check if OTP exists and is valid
 * @param {string} email
 * @param {string} otp
 * @returns {boolean}
 */
function isValid(email, otp) {
  const record = get(email);
  const now = Date.now();
  return record && String(record.otp) === String(otp) && record.expiresAt > now;
}

module.exports = { set, get, remove, isValid };

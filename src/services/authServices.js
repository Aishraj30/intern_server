// Load environment variables for JWT secret
require('dotenv').config();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRY = process.env.JWT_EXPIRY || '1d';
const SALT_ROUNDS = 10;

/**
 * Hashes a plain text password using bcrypt.
 * @param {string} password - The plain text password.
 * @returns {Promise<string>} - The hashed password string.
 */
async function hashPassword(password) {
    if (!password) {
        throw new Error("Password cannot be empty.");
    }
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    return bcrypt.hash(password, salt);
}

/**
 * Compares a plain text password with a stored hash.
 * @param {string} password - The plain text password provided by the user.
 * @param {string} hash - The stored hashed password.
 * @returns {Promise<boolean>} - True if passwords match, false otherwise.
 */
async function comparePassword(password, hash) {
    if (!password || !hash) {
        return false;
    }
    return bcrypt.compare(password, hash);
}

/**
 * Generates a JSON Web Token (JWT) for the user.
 * @param {object} payload - The data to store in the token (e.g., user_id, user_role).
 * @returns {string} - The generated JWT.
 */
function generateToken(payload) {
    if (!JWT_SECRET) {
        console.error("JWT_SECRET is not defined in .env");
        throw new Error("Server authentication configuration missing.");
    }
    // Payload typically includes user ID and role for authorization checks later
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: JWT_EXPIRY,
    });
}

module.exports = {
    hashPassword,
    comparePassword,
    generateToken,
};
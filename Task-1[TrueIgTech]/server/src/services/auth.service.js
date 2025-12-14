import bcrypt from 'bcryptjs';
import { User } from '../models/user.model.js';
import { createToken } from '../utils/token.js';

const SALT_ROUNDS = 10;

export async function registerUser({ username, email, password, profileImage }) {
  const existingUser = await User.findOne({ $or: [{ email }, { username }] });
  if (existingUser) {
    const message = existingUser.email === email ? 'Email already in use' : 'Username already taken';
    const error = new Error(message);
    error.status = 400;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ username, email, password: hashedPassword, profileImage });

  return {
    token: createToken(user.id),
    user: user.toProfileJSON(user.id),
  };
}

export async function authenticateUser({ email, password }) {
  const user = await User.findOne({ email });
  if (!user) {
    const error = new Error('Invalid email or password');
    error.status = 401;
    throw error;
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    const error = new Error('Invalid email or password');
    error.status = 401;
    throw error;
  }

  return {
    token: createToken(user.id),
    user: user.toProfileJSON(user.id),
  };
}

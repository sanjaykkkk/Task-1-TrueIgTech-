import { registerUser, authenticateUser } from '../services/auth.service.js';

export async function register(req, res) {
  const { username, email, password, profileImage } = req.body;
  const result = await registerUser({ username, email, password, profileImage });
  res.status(201).json(result);
}

export async function login(req, res) {
  const { email, password } = req.body;
  const result = await authenticateUser({ email, password });
  res.status(200).json(result);
}

export async function getCurrentUser(req, res) {
  res.status(200).json({ user: req.user.toProfileJSON(req.user._id) });
}

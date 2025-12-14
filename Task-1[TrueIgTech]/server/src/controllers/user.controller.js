import { getUserProfile, followUser, unfollowUser, searchUsers } from '../services/user.service.js';

export async function getMe(req, res) {
  const profile = await getUserProfile({ currentUserId: req.user._id, profileUserId: req.user._id });
  res.status(200).json({ user: profile });
}

export async function getUser(req, res) {
  const profile = await getUserProfile({ currentUserId: req.user._id, profileUserId: req.params.id });
  res.status(200).json({ user: profile });
}

export async function search(req, res) {
  const results = await searchUsers({ currentUserId: req.user._id, query: req.query.q, limit: 20 });
  res.status(200).json({ users: results });
}

export async function follow(req, res) {
  const updated = await followUser({ currentUser: req.user, targetUserId: req.params.id });
  res.status(200).json({ user: updated });
}

export async function unfollow(req, res) {
  const updated = await unfollowUser({ currentUser: req.user, targetUserId: req.params.id });
  res.status(200).json({ user: updated });
}

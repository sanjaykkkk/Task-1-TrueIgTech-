import mongoose from 'mongoose';
import { User } from '../models/user.model.js';

function ensureNotSelfAction(currentUserId, targetUserId) {
  if (currentUserId.equals(targetUserId)) {
    const error = new Error('You cannot follow yourself');
    error.status = 400;
    throw error;
  }
}

export async function getUserProfile({ currentUserId, profileUserId }) {
  const user = await User.findById(profileUserId);
  if (!user) {
    const error = new Error('User not found');
    error.status = 404;
    throw error;
  }

  return user.toProfileJSON(currentUserId);
}

export async function followUser({ currentUser, targetUserId }) {
  ensureNotSelfAction(currentUser._id, targetUserId);

  const target = await User.findById(targetUserId);
  if (!target) {
    const error = new Error('User not found');
    error.status = 404;
    throw error;
  }

  const isAlreadyFollowing = currentUser.following.some((entry) => entry.user.equals(targetUserId));
  if (isAlreadyFollowing) {
    const error = new Error('Already following this user');
    error.status = 400;
    throw error;
  }

  currentUser.following.push({ user: new mongoose.Types.ObjectId(targetUserId) });
  target.followers.push({ user: currentUser._id });

  await Promise.all([currentUser.save(), target.save()]);

  return target.toProfileJSON(currentUser._id);
}

export async function searchUsers({ currentUserId, query, limit = 20 }) {
  const trimmed = query?.trim();
  if (!trimmed) {
    return [];
  }

  const escaped = trimmed.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
  const regex = new RegExp(escaped, 'i');

  const users = await User.find({
    _id: { $ne: currentUserId },
    $or: [{ username: regex }, { email: regex }],
  })
    .limit(limit)
    .sort({ username: 1 });

  return users.map((user) => user.toProfileJSON(currentUserId));
}

export async function unfollowUser({ currentUser, targetUserId }) {
  ensureNotSelfAction(currentUser._id, targetUserId);

  const target = await User.findById(targetUserId);
  if (!target) {
    const error = new Error('User not found');
    error.status = 404;
    throw error;
  }

  const wasFollowing = currentUser.following.some((entry) => entry.user.equals(targetUserId));
  if (!wasFollowing) {
    const error = new Error('You are not following this user');
    error.status = 400;
    throw error;
  }

  currentUser.following = currentUser.following.filter((entry) => !entry.user.equals(targetUserId));
  target.followers = target.followers.filter((entry) => !entry.user.equals(currentUser._id));

  await Promise.all([currentUser.save(), target.save()]);

  return target.toProfileJSON(currentUser._id);
}

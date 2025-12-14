import mongoose from 'mongoose';
import { Post } from '../models/post.model.js';
import { User } from '../models/user.model.js';

export async function createPost({ userId, imageUrl, caption }) {
  const post = await Post.create({ user: userId, imageUrl, caption });
  return enrichPost(post, userId);
}

export async function getPostById({ postId, currentUserId }) {
  const post = await Post.findById(postId).populate('user', 'username profileImage');
  if (!post) {
    const error = new Error('Post not found');
    error.status = 404;
    throw error;
  }

  return formatPost(post, currentUserId);
}

export async function likePost({ postId, currentUserId }) {
  const post = await Post.findById(postId);
  if (!post) {
    const error = new Error('Post not found');
    error.status = 404;
    throw error;
  }

  const alreadyLiked = post.likes.some((id) => id.equals(currentUserId));
  if (alreadyLiked) {
    const error = new Error('You already liked this post');
    error.status = 400;
    throw error;
  }

  post.likes.push(new mongoose.Types.ObjectId(currentUserId));
  await post.save();

  return enrichPost(post, currentUserId);
}

export async function unlikePost({ postId, currentUserId }) {
  const post = await Post.findById(postId);
  if (!post) {
    const error = new Error('Post not found');
    error.status = 404;
    throw error;
  }

  const wasLiked = post.likes.some((id) => id.equals(currentUserId));
  if (!wasLiked) {
    const error = new Error('You have not liked this post');
    error.status = 400;
    throw error;
  }

  post.likes = post.likes.filter((id) => !id.equals(currentUserId));
  await post.save();

  return enrichPost(post, currentUserId);
}

export async function addComment({ postId, currentUserId, text }) {
  const post = await Post.findById(postId);
  if (!post) {
    const error = new Error('Post not found');
    error.status = 404;
    throw error;
  }

  post.comments.push({ user: currentUserId, text });
  await post.save();

  return enrichPost(post, currentUserId);
}

export async function getFeed({ currentUser }) {
  const followingIds = currentUser.following.map((entry) => entry.user.toString());
  followingIds.push(currentUser._id.toString());

  const posts = await Post.find({ user: { $in: followingIds } })
    .sort({ createdAt: -1 })
    .populate('user', 'username profileImage')
    .populate('comments.user', 'username profileImage');

  return posts.map((post) => formatPost(post, currentUser._id));
}

export async function getPostsByUser({ userId, currentUserId }) {
  const posts = await Post.find({ user: userId })
    .sort({ createdAt: -1 })
    .populate('user', 'username profileImage')
    .populate('comments.user', 'username profileImage');

  return posts.map((post) => formatPost(post, currentUserId));
}

async function enrichPost(post, currentUserId) {
  await post.populate('user', 'username profileImage');
  await post.populate('comments.user', 'username profileImage');
  return formatPost(post, currentUserId);
}

function formatPost(post, currentUserId) {
  return {
    id: post._id,
    imageUrl: post.imageUrl,
    caption: post.caption,
    createdAt: post.createdAt,
    likeCount: post.likes.length,
    hasLiked: currentUserId ? post.likes.some((id) => id.equals(currentUserId)) : false,
    user: {
      id: post.user._id,
      username: post.user.username,
      profileImage: post.user.profileImage,
    },
    comments: post.comments.map((comment) => ({
      id: comment._id,
      text: comment.text,
      createdAt: comment.createdAt,
      user: comment.user && comment.user.username
        ? {
            id: comment.user._id,
            username: comment.user.username,
            profileImage: comment.user.profileImage,
          }
        : { id: comment.user, username: 'Unknown', profileImage: '' },
    })),
  };
}

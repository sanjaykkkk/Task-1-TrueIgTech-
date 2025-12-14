import {
  createPost,
  getPostById,
  likePost,
  unlikePost,
  addComment,
  getFeed,
  getPostsByUser,
} from '../services/post.service.js';

export async function create(req, res) {
  const { imageUrl, caption } = req.body;
  if (!imageUrl) {
    return res.status(400).json({ message: 'Image URL is required' });
  }

  const post = await createPost({ userId: req.user._id, imageUrl, caption });
  res.status(201).json({ post });
}

export async function getById(req, res) {
  const post = await getPostById({ postId: req.params.id, currentUserId: req.user._id });
  res.status(200).json({ post });
}

export async function like(req, res) {
  const post = await likePost({ postId: req.params.id, currentUserId: req.user._id });
  res.status(200).json({ post });
}

export async function unlike(req, res) {
  const post = await unlikePost({ postId: req.params.id, currentUserId: req.user._id });
  res.status(200).json({ post });
}

export async function comment(req, res) {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ message: 'Comment text is required' });
  }

  const post = await addComment({ postId: req.params.id, currentUserId: req.user._id, text });
  res.status(201).json({ post });
}

export async function feed(req, res) {
  const posts = await getFeed({ currentUser: req.user });
  res.status(200).json({ posts });
}

export async function listByUser(req, res) {
  const posts = await getPostsByUser({ userId: req.params.id, currentUserId: req.user._id });
  res.status(200).json({ posts });
}

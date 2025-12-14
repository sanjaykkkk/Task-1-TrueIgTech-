import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const postSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    caption: {
      type: String,
      trim: true,
      maxlength: 2200,
      default: '',
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    likes: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'User',
      default: [],
    },
    comments: {
      type: [commentSchema],
      default: [],
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

postSchema.methods.toFeedJSON = function toFeedJSON(currentUserId) {
  return {
    id: this._id,
    imageUrl: this.imageUrl,
    caption: this.caption,
    createdAt: this.createdAt,
    likeCount: this.likes.length,
    hasLiked: currentUserId ? this.likes.some((id) => id.equals(currentUserId)) : false,
    user: this.user,
    comments: this.comments,
  };
};

export const Post = mongoose.model('Post', postSchema);

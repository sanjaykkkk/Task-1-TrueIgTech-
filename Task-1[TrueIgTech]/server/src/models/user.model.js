import mongoose from 'mongoose';

const followerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    followedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      minlength: 3,
      maxlength: 30,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    profileImage: {
      type: String,
      default: '',
    },
    followers: {
      type: [followerSchema],
      default: [],
    },
    following: {
      type: [followerSchema],
      default: [],
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

userSchema.methods.toProfileJSON = function toProfileJSON(currentUserId) {
  const isFollowing = currentUserId
    ? this.followers.some((entry) => entry.user.equals(currentUserId))
    : false;

  return {
    id: this._id,
    username: this.username,
    email: this.email,
    profileImage: this.profileImage,
    followersCount: this.followers.length,
    followingCount: this.following.length,
    isFollowing,
    createdAt: this.createdAt,
  };
};

export const User = mongoose.model('User', userSchema);

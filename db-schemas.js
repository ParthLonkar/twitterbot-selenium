// db/schemas.js - MongoDB Schemas for X Automation Platform

const mongoose = require('mongoose');

// ==================== USER SCHEMA ====================

const UserSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  username: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    minlength: 3,
    maxlength: 30,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  passwordHash: {
    type: String,
    required: true,
  },
  displayName: {
    type: String,
    maxlength: 50,
  },
  bio: {
    type: String,
    maxlength: 160,
  },
  profileImageUrl: String,
  followers: {
    type: Number,
    default: 0,
  },
  following: {
    type: Number,
    default: 0,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  accountStatus: {
    type: String,
    enum: ['active', 'suspended', 'dormant'],
    default: 'active',
  },
});

// ==================== POST SCHEMA ====================

const PostSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  postId: {
    type: String,
    unique: true,
    required: true,
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: {
    type: String,
    required: true,
    maxlength: 280,
    minlength: 1,
  },
  mediaUrls: [String],
  hashtags: [String],
  mentions: [
    {
      username: String,
      userId: mongoose.Schema.Types.ObjectId,
    },
  ],
  likes: {
    type: Number,
    default: 0,
  },
  retweets: {
    type: Number,
    default: 0,
  },
  replies: {
    type: Number,
    default: 0,
  },
  likedBy: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
  retweetedBy: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
  isReply: {
    type: Boolean,
    default: false,
  },
  replyTo: {
    type: String,
    ref: 'Post',
  },
  scheduledAt: Date,
  isScheduled: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  deletedAt: Date,
  isDeleted: {
    type: Boolean,
    default: false,
  },
});

// ==================== SESSION SCHEMA ====================

const SessionSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  sessionId: {
    type: String,
    unique: true,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  token: String,
  ipAddress: String,
  userAgent: String,
  loginTime: {
    type: Date,
    default: Date.now,
  },
  lastActivity: {
    type: Date,
    default: Date.now,
  },
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  loginDevice: {
    type: String,
    enum: ['web', 'mobile', 'api'],
    default: 'web',
  },
});

// ==================== ENGAGEMENT SCHEMA ====================

const EngagementSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  postLikes: [
    {
      postId: {
        type: String,
        ref: 'Post',
      },
      likedAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  postRetweets: [
    {
      postId: {
        type: String,
        ref: 'Post',
      },
      retweetedAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  followers: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
  following: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
  totalLikesGiven: {
    type: Number,
    default: 0,
  },
  totalRetweetsGiven: {
    type: Number,
    default: 0,
  },
  totalFollowers: {
    type: Number,
    default: 0,
  },
  totalFollowing: {
    type: Number,
    default: 0,
  },
});

// ==================== ANALYTICS SCHEMA ====================

const AnalyticsSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
    index: true,
  },
  postsCreated: {
    type: Number,
    default: 0,
  },
  likesReceived: {
    type: Number,
    default: 0,
  },
  retweetsReceived: {
    type: Number,
    default: 0,
  },
  repliesReceived: {
    type: Number,
    default: 0,
  },
  impressions: {
    type: Number,
    default: 0,
  },
  engagementRate: {
    type: Number,
    default: 0,
  },
  newFollowers: {
    type: Number,
    default: 0,
  },
  topPost: {
    postId: String,
    engagement: Number,
  },
});

// ==================== AUDIT LOG SCHEMA ====================

const AuditLogSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  action: {
    type: String,
    required: true,
    enum: [
      'LOGIN',
      'LOGOUT',
      'POST_CREATE',
      'POST_DELETE',
      'POST_LIKE',
      'POST_RETWEET',
      'FOLLOW',
      'UNFOLLOW',
      'UPDATE_PROFILE',
      'ACCOUNT_SUSPEND',
      'LOGIN_FAILED',
    ],
  },
  resourceType: String,
  resourceId: String,
  details: mongoose.Schema.Types.Mixed,
  ipAddress: String,
  userAgent: String,
  status: {
    type: String,
    enum: ['success', 'failure', 'pending'],
    default: 'success',
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

// ==================== SCHEDULED POST SCHEMA ====================

const ScheduledPostSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: {
    type: String,
    required: true,
    maxlength: 280,
  },
  scheduledTime: {
    type: Date,
    required: true,
    index: true,
  },
  status: {
    type: String,
    enum: ['pending', 'published', 'failed', 'cancelled'],
    default: 'pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  publishedAt: Date,
  errorMessage: String,
  retryCount: {
    type: Number,
    default: 0,
  },
});

// ==================== RATE LIMIT SCHEMA ====================

const RateLimitSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  endpoint: {
    type: String,
    required: true,
  },
  requestCount: {
    type: Number,
    default: 0,
  },
  windowStart: {
    type: Date,
    default: Date.now,
  },
  windowEnd: {
    type: Date,
    default: () => new Date(Date.now() + 15 * 60 * 1000), // 15 minutes
  },
  isBlocked: {
    type: Boolean,
    default: false,
  },
});

// ==================== EXPORT MODELS ====================

module.exports = {
  User: mongoose.model('User', UserSchema),
  Post: mongoose.model('Post', PostSchema),
  Session: mongoose.model('Session', SessionSchema),
  Engagement: mongoose.model('Engagement', EngagementSchema),
  Analytics: mongoose.model('Analytics', AnalyticsSchema),
  AuditLog: mongoose.model('AuditLog', AuditLogSchema),
  ScheduledPost: mongoose.model('ScheduledPost', ScheduledPostSchema),
  RateLimit: mongoose.model('RateLimit', RateLimitSchema),
};

/*
DATABASE INDEXES:
- User: username, email
- Post: author, createdAt, isDeleted
- Session: sessionId, user, expiresAt
- AnalyticsDaily: user, date
- AuditLog: user, timestamp, action
- ScheduledPost: author, scheduledTime, status

QUERIES FREQUENTLY USED:
1. Find user posts: Post.find({ author: userId, isDeleted: false }).sort({ createdAt: -1 })
2. Get user engagement: Engagement.findOne({ user: userId })
3. Fetch active sessions: Session.find({ isActive: true, expiresAt: { $gt: Date.now() } })
4. Get analytics: Analytics.find({ user: userId, date: { $gte: startDate } })
5. Check rate limits: RateLimit.findOne({ user: userId, endpoint, windowEnd: { $gt: Date.now() } })
*/

# X Automation Platform - Complete Setup Guide

## 📋 Project Overview

A full-stack X (Twitter) automation platform that allows you to:
- ✅ Manage multiple X accounts simultaneously
- ✅ Create and schedule posts from a unified interface
- ✅ Like and retweet posts from multiple accounts
- ✅ View analytics and engagement metrics
- ✅ Session management for multiple users
- ✅ JWT-based authentication

**Important**: This is a simulation/testing platform. For production use with real X API, you'll need to integrate the official X API endpoints.

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- React 18+
- Terminal/Command line access

### Installation Steps

#### 1. Backend Setup

```bash
# Navigate to your project directory
cd /path/to/project

# Install backend dependencies
npm install

# Start the backend server
npm start
```

The backend will run on `http://localhost:5000`

#### 2. Frontend Setup

```bash
# In a new terminal, install frontend dependencies
npm install react lucide-react

# Run the frontend development server
npm run dev
```

The frontend will run on `http://localhost:3000`

#### 3. Access the Application

Open your browser and go to: `http://localhost:3000`

---

## 📱 Feature Walkthrough

### Dashboard Tab
- View active account count
- See total posts created
- Monitor total likes received
- Real-time statistics

### Manage Accounts Tab
- **Add Account**: Enter username and password to add new accounts
- **Login**: Authenticate accounts to activate sessions
- **View Sessions**: See all active login sessions
- **Remove/Logout**: Disconnect accounts as needed

### Create Post Tab
- Select an active account from sidebar
- Write posts (max 280 characters)
- Real-time character counter
- Instant posting to platform

### Feed Tab
- View all posts from all users
- Like posts from any active account
- Retweet posts
- View engagement metrics
- Post timestamps and engagement counts

---

## 🔐 Authentication & Security

### Login Flow
1. User provides username/password
2. Backend validates credentials
3. JWT token generated (24-hour expiration)
4. Session ID created for tracking
5. Token stored in memory for API requests

### Token Structure
```json
{
  "username": "user123",
  "sessionId": "uuid-string",
  "iat": 1635789012,
  "exp": 1635875412
}
```

### Security Features
- JWT-based authentication
- Token expiration (24 hours)
- CORS protection
- Session tracking
- Input validation

---

## 🔄 API Endpoints

### Authentication Endpoints

#### POST `/api/auth/login`
Login a user account
```json
{
  "username": "user123",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "token": "jwt_token_here",
  "sessionId": "uuid-here",
  "username": "user123"
}
```

#### POST `/api/auth/logout`
Logout and terminate session
```json
{
  "sessionId": "uuid-here"
}
```

#### POST `/api/auth/verify`
Verify token validity
```json
{
  "token": "jwt_token_here"
}
```

---

### Post Endpoints

#### POST `/api/posts/create`
Create a new post
```json
{
  "accountId": "account-id",
  "content": "Your post content here",
  "token": "jwt_token_here"
}
```

#### GET `/api/posts/all`
Retrieve all posts from all users
- No parameters required
- Returns paginated results

#### GET `/api/posts/user/:username`
Get posts from specific user
- **Parameter**: username (string)

#### POST `/api/posts/like`
Like a post
```json
{
  "postId": "post-id",
  "accountId": "account-id",
  "token": "jwt_token_here"
}
```

#### POST `/api/posts/retweet`
Retweet a post
```json
{
  "postId": "post-id",
  "accountId": "account-id",
  "token": "jwt_token_here"
}
```

#### DELETE `/api/posts/:postId`
Delete a post
```json
{
  "token": "jwt_token_here"
}
```

---

### Analytics Endpoints

#### GET `/api/analytics/user/:username`
Get user-specific analytics
- **Parameter**: username

Response includes:
- Total posts
- Total likes
- Total retweets
- Average engagement
- Top performing post

#### GET `/api/analytics/global`
Get platform-wide analytics

Response includes:
- Total users
- Total posts
- Total likes/retweets
- Active sessions
- Top 5 posts

---

## 📊 Sample Test Data

### Test Account Credentials
```
Account 1:
  Username: alice
  Password: password123

Account 2:
  Username: bob
  Password: password456

Account 3:
  Username: charlie
  Password: password789
```

### Testing Workflow
1. Add account credentials in "Manage Accounts" tab
2. Click "Login" to authenticate each account
3. Select account from sidebar (will be highlighted in blue)
4. Go to "Create Post" tab
5. Write your post
6. Click "Post" button
7. Visit "Feed" tab to see all posts
8. Select different accounts to like/retweet posts

---

## 🛠️ Project Structure

```
x-automation-platform/
├── server.js                 # Express backend server
├── frontend.jsx              # React UI component
├── package.json              # NPM dependencies
├── .env                       # Environment configuration
├── README.md                  # This file
└── logs/                      # Log files directory
```

---

## 🔧 Environment Variables

Edit `.env` file to customize:

```env
PORT=5000                          # Server port
NODE_ENV=development               # Environment mode
JWT_SECRET=your_secret_key         # JWT signing key
CORS_ORIGIN=http://localhost:3000  # Allowed frontend origin
MAX_POST_LENGTH=280                # Maximum post characters
MAX_POSTS_PER_HOUR=20              # Rate limiting
```

---

## 📈 Data Storage

### Current Implementation
- In-memory storage (data resets on server restart)
- Suitable for development/testing

### Production Implementation
Recommended database solutions:
- MongoDB
- PostgreSQL
- Firebase Firestore

---

## 🐛 Troubleshooting

### Issue: "Connection error" when logging in
**Solution**: 
- Ensure backend server is running on port 5000
- Check CORS configuration
- Verify username/password are entered

### Issue: Posts not appearing in feed
**Solution**:
- Select an account from sidebar first
- Verify account is logged in (green indicator)
- Check character count is within 280 limit

### Issue: Cannot like/retweet
**Solution**:
- Select an active account from sidebar
- Verify token hasn't expired
- Try logging in again

### Issue: "Token verification failed"
**Solution**:
- Session may have expired
- Log out and log back in
- Check server is running

---

## 🔌 Integration with Real X API

To integrate with actual X (Twitter) API:

1. **Get API Credentials**
   - Go to https://developer.twitter.com
   - Create application
   - Get API Key, API Secret, Bearer Token

2. **Update Backend**
   - Replace simulated login with `twitter-api-v2` package
   - Implement real post creation
   - Add real engagement endpoints

3. **Example Integration**
```javascript
const { TwitterApi } = require('twitter-api-v2');

const client = new TwitterApi({
  appKey: process.env.X_API_KEY,
  appSecret: process.env.X_API_SECRET,
  accessToken: process.env.X_ACCESS_TOKEN,
  accessSecret: process.env.X_ACCESS_SECRET,
});

// Use client.v2.tweet(), client.v2.like(), etc.
```

4. **Install Twitter API Package**
```bash
npm install twitter-api-v2
```

---

## 📝 Features Implemented

### ✅ Completed
- Multi-account login/logout
- Session management
- JWT authentication
- Post creation (280 char limit)
- Like functionality
- Retweet functionality
- Feed display
- User analytics
- Global analytics
- Active session tracking
- CORS support
- Error handling

### 🔮 Future Enhancements
- Database persistence
- Schedule posts for later
- Advanced analytics
- Post templates
- Hashtag suggestions
- Trending topics
- Direct messaging
- User following/followers
- Media uploads
- Real X API integration
- Rate limiting
- User profile management

---

## 📞 Support & Documentation

### API Documentation
All endpoints are documented in the API Endpoints section above.

### Common Tasks

**Create Multiple Posts**
```
1. Select Account A
2. Create Post 1
3. Select Account B
4. Create Post 2
5. View all in Feed tab
```

**Engage with Posts**
```
1. Login multiple accounts
2. Select Account A
3. Go to Feed
4. Like/Retweet posts
5. Switch to Account B
6. Like/Retweet same post
7. Check analytics for post
```

**Monitor Analytics**
```
1. Create several posts
2. Get likes/retweets
3. Visit /api/analytics/global
4. Or /api/analytics/user/:username
```

---

## ⚖️ Legal Disclaimer

This is a demonstration/testing platform. When using with real X API:
- Comply with X API Terms of Service
- Don't spam or abuse accounts
- Follow X Community Guidelines
- Respect user privacy
- Use for legitimate purposes only

---

## 📄 License

MIT License - Feel free to modify and use for your projects.

---

## 🎯 Getting Help

If you encounter issues:
1. Check terminal error messages
2. Verify all services are running
3. Review the Troubleshooting section
4. Check API endpoints are correct
5. Ensure environment variables are set

---

**Happy Automating! 🚀**
#   t w i t t e r b o t  
 
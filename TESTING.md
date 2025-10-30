# X Automation Platform - API Testing Guide

## 🧪 Testing with cURL

### 1. Authentication Tests

#### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "alice",
    "password": "password123"
  }'
```

Expected Response:
```json
{
  "success": true,
  "message": "Successfully logged in as @alice",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "sessionId": "uuid-string-here",
  "username": "alice"
}
```

#### Verify Token
```bash
curl -X POST http://localhost:5000/api/auth/verify \
  -H "Content-Type: application/json" \
  -d '{
    "token": "your_jwt_token_here"
  }'
```

#### Logout
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "your_session_id_here"
  }'
```

---

### 2. Post Creation Tests

#### Create Post
```bash
curl -X POST http://localhost:5000/api/posts/create \
  -H "Content-Type: application/json" \
  -d '{
    "accountId": "account-123",
    "content": "Hello World! This is my first post.",
    "token": "your_jwt_token_here"
  }'
```

Expected Response:
```json
{
  "success": true,
  "message": "Post created successfully",
  "post": {
    "id": "post-uuid-123",
    "author": "alice",
    "content": "Hello World! This is my first post.",
    "timestamp": "10:30 AM",
    "likes": 0,
    "retweets": 0,
    "replies": 0,
    "isLiked": false,
    "isRetweeted": false,
    "createdAt": "2025-01-15T10:30:00.000Z"
  }
}
```

#### Get All Posts
```bash
curl -X GET http://localhost:5000/api/posts/all
```

#### Get Posts by User
```bash
curl -X GET http://localhost:5000/api/posts/user/alice
```

---

### 3. Engagement Tests

#### Like Post
```bash
curl -X POST http://localhost:5000/api/posts/like \
  -H "Content-Type: application/json" \
  -d '{
    "postId": "post-uuid-123",
    "accountId": "account-123",
    "token": "your_jwt_token_here"
  }'
```

#### Retweet Post
```bash
curl -X POST http://localhost:5000/api/posts/retweet \
  -H "Content-Type: application/json" \
  -d '{
    "postId": "post-uuid-123",
    "accountId": "account-123",
    "token": "your_jwt_token_here"
  }'
```

#### Delete Post
```bash
curl -X DELETE http://localhost:5000/api/posts/post-uuid-123 \
  -H "Content-Type: application/json" \
  -d '{
    "token": "your_jwt_token_here"
  }'
```

---

### 4. Analytics Tests

#### Get User Analytics
```bash
curl -X GET http://localhost:5000/api/analytics/user/alice
```

Response:
```json
{
  "success": true,
  "username": "alice",
  "totalPosts": 5,
  "totalLikes": 23,
  "totalRetweets": 12,
  "totalEngagement": 35,
  "averageEngagement": "7.00",
  "topPost": {
    "id": "post-123",
    "content": "Best post ever!",
    "likes": 10,
    "retweets": 5
  }
}
```

#### Get Global Analytics
```bash
curl -X GET http://localhost:5000/api/analytics/global
```

---

### 5. Session Management Tests

#### Get Active Sessions
```bash
curl -X GET http://localhost:5000/api/sessions/active
```

---

### 6. Health Check
```bash
curl -X GET http://localhost:5000/api/health
```

---

## 📮 Postman Collection

Import this collection into Postman:

```json
{
  "info": {
    "name": "X Automation API",
    "description": "API collection for X Automation Platform",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Authentication",
      "item": [
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"username\": \"alice\",\n  \"password\": \"password123\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/auth/login",
              "host": ["{{base_url}}"],
              "path": ["api", "auth", "login"]
            }
          }
        },
        {
          "name": "Verify Token",
          "request": {
            "method": "POST",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"token\": \"{{token}}\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/auth/verify",
              "host": ["{{base_url}}"],
              "path": ["api", "auth", "verify"]
            }
          }
        },
        {
          "name": "Logout",
          "request": {
            "method": "POST",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"sessionId\": \"{{sessionId}}\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/auth/logout",
              "host": ["{{base_url}}"],
              "path": ["api", "auth", "logout"]
            }
          }
        }
      ]
    },
    {
      "name": "Posts",
      "item": [
        {
          "name": "Create Post",
          "request": {
            "method": "POST",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"accountId\": \"account-123\",\n  \"content\": \"Hello World!\",\n  \"token\": \"{{token}}\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/posts/create",
              "host": ["{{base_url}}"],
              "path": ["api", "posts", "create"]
            }
          }
        },
        {
          "name": "Get All Posts",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/posts/all",
              "host": ["{{base_url}}"],
              "path": ["api", "posts", "all"]
            }
          }
        },
        {
          "name": "Get User Posts",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/posts/user/alice",
              "host": ["{{base_url}}"],
              "path": ["api", "posts", "user", "alice"]
            }
          }
        },
        {
          "name": "Like Post",
          "request": {
            "method": "POST",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"postId\": \"post-uuid-123\",\n  \"accountId\": \"account-123\",\n  \"token\": \"{{token}}\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/posts/like",
              "host": ["{{base_url}}"],
              "path": ["api", "posts", "like"]
            }
          }
        },
        {
          "name": "Retweet Post",
          "request": {
            "method": "POST",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"postId\": \"post-uuid-123\",\n  \"accountId\": \"account-123\",\n  \"token\": \"{{token}}\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/posts/retweet",
              "host": ["{{base_url}}"],
              "path": ["api", "posts", "retweet"]
            }
          }
        },
        {
          "name": "Delete Post",
          "request": {
            "method": "DELETE",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"token\": \"{{token}}\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/posts/post-uuid-123",
              "host": ["{{base_url}}"],
              "path": ["api", "posts", "post-uuid-123"]
            }
          }
        }
      ]
    },
    {
      "name": "Analytics",
      "item": [
        {
          "name": "User Analytics",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/analytics/user/alice",
              "host": ["{{base_url}}"],
              "path": ["api", "analytics", "user", "alice"]
            }
          }
        },
        {
          "name": "Global Analytics",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/analytics/global",
              "host": ["{{base_url}}"],
              "path": ["api", "analytics", "global"]
            }
          }
        }
      ]
    }
  ],
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:5000"
    },
    {
      "key": "token",
      "value": ""
    },
    {
      "key": "sessionId",
      "value": ""
    }
  ]
}
```

---

## 🔄 Test Scenarios

### Scenario 1: Multi-Account Posting
1. Login as alice: `POST /api/auth/login`
2. Create post: `POST /api/posts/create`
3. Login as bob: `POST /api/auth/login`
4. Create post: `POST /api/posts/create`
5. Get all posts: `GET /api/posts/all`

### Scenario 2: Engagement Test
1. Login as alice
2. Create post
3. Login as bob
4. Like alice's post: `POST /api/posts/like`
5. Retweet alice's post: `POST /api/posts/retweet`
6. Get user analytics: `GET /api/analytics/user/alice`

### Scenario 3: Session Management
1. Login multiple users
2. Get active sessions: `GET /api/sessions/active`
3. Verify each token: `POST /api/auth/verify`
4. Logout each user: `POST /api/auth/logout`

---

## 📊 Expected Test Results

### Login Test
- Status: 200
- Contains: token, sessionId, username

### Post Creation
- Status: 200
- Post has: id, author, content, timestamp, likes: 0

### Like/Retweet
- Status: 200
- Engagement count increases

### Analytics
- Correct: totalPosts, totalLikes, totalRetweets counts

---

## 🐛 Debugging Tips

1. **Enable Debug Logging**
   ```javascript
   logger.debug('Request received:', req.body);
   ```

2. **Check Token**
   ```bash
   curl http://localhost:5000/api/auth/verify \
     -H "Content-Type: application/json" \
     -d '{"token": "your_token"}'
   ```

3. **View Active Sessions**
   ```bash
   curl http://localhost:5000/api/sessions/active
   ```

4. **Monitor Server**
   ```bash
   curl http://localhost:5000/api/health
   ```

---

## ✅ Checklist

- [ ] Backend server running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can login with test credentials
- [ ] Can create posts
- [ ] Can like/retweet posts
- [ ] Analytics showing correct data
- [ ] Multiple accounts can interact
- [ ] Sessions persist correctly
- [ ] Tokens expire after 24 hours
- [ ] Rate limiting working

---

**Happy Testing! 🚀**

# X Automation Platform - Quick Reference Card

## 🚀 Start in 30 Seconds

```bash
npm install                    # Install dependencies
npm start                      # Start backend (port 5000)
# Open new terminal
npm run dev                    # Start frontend (port 3000)
# Open browser: http://localhost:3000
```

---

## 📱 UI Tabs

| Tab | Purpose |
|-----|---------|
| **Dashboard** | View statistics & metrics |
| **Manage Accounts** | Add/login accounts |
| **Create Post** | Write & publish posts |
| **Feed** | View all posts & engage |

---

## 🔑 Test Credentials

```
alice / password123
bob / password456
charlie / password789
```

---

## 🎯 Basic Workflow

1. **Add Account**: Manage Accounts → Add Account
2. **Login**: Click "Login" button
3. **Create Post**: Select account → Create Post tab → Write → Post
4. **Engage**: Feed tab → Like/Retweet posts

---

## 📡 Key API Endpoints

```
LOGIN           POST /api/auth/login
CREATE POST     POST /api/posts/create
GET POSTS       GET  /api/posts/all
LIKE POST       POST /api/posts/like
RETWEET         POST /api/posts/retweet
GET ANALYTICS   GET  /api/analytics/user/:name
```

---

## 🧪 Test with cURL

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"password123"}'

# Create Post
curl -X POST http://localhost:5000/api/posts/create \
  -H "Content-Type: application/json" \
  -d '{
    "accountId":"1",
    "content":"Hello!",
    "token":"jwt_token_here"
  }'
```

---

## 🔧 Environment Variables

```env
PORT=5000
JWT_SECRET=change_me_in_production
NODE_ENV=development
MAX_POST_LENGTH=280
```

---

## 🐳 Docker Quick Start

```bash
docker-compose up -d        # Start all services
docker-compose logs -f      # View logs
docker-compose down         # Stop all services
```

---

## 📊 Features

✅ Multi-account management
✅ Post creation (280 char limit)
✅ Like & retweet functionality
✅ Analytics & statistics
✅ JWT authentication
✅ Real-time UI updates
✅ Session management

---

## ⚙️ Configuration Files

- `server.js` - Backend logic
- `frontend.jsx` - React UI
- `package.json` - Dependencies
- `.env` - Environment config
- `db-schemas.js` - Database schemas
- `server.config.js` - Middleware & utilities

---

## 🐛 Common Issues

| Problem | Solution |
|---------|----------|
| Connection error | Ensure backend running on 5000 |
| Login fails | Check credentials in test list |
| Posts won't post | Select account, max 280 chars |
| Feed empty | Create a post first |

---

## 📈 Project Structure

```
├── Frontend (React)
│   └── Multi-tab interface
│
├── Backend (Express)
│   ├── Auth routes
│   ├── Post routes
│   └── Analytics routes
│
└── Data Storage
    └── In-memory (JSON objects)
```

---

## 🔐 Security

- JWT tokens (24-hour expiration)
- CORS protection
- Rate limiting
- Input validation
- Session tracking

---

## 📚 Documentation

- `README.md` - Full setup guide
- `TESTING.md` - API testing guide
- `PROJECT_GUIDE.md` - Complete overview
- Code comments in all files

---

## 🎯 Next Steps

1. ✅ Install dependencies
2. ✅ Start backend & frontend
3. ✅ Add test account
4. ✅ Create first post
5. ✅ Like/retweet from another account
6. ✅ Check analytics

---

## 💡 Pro Tips

- Switch accounts instantly (sidebar)
- View engagement in real-time
- Check analytics for insights
- Use "Feed" tab to see all posts
- Multiple accounts can interact

---

## 🚀 Production Ready

Features included:
- Error handling
- Rate limiting (ready)
- Input validation
- Logging system
- Docker support
- MongoDB schemas

---

## 📞 Quick Links

- Backend API: `http://localhost:5000`
- Frontend UI: `http://localhost:3000`
- Health Check: `http://localhost:5000/api/health`
- API Docs: See `TESTING.md`

---

**Version**: 1.0.0 | **Last Updated**: October 27, 2025 | **Status**: Ready to Use 🎉

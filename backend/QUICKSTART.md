# 🚀 Quick Start Guide

## Prerequisites
- Node.js installed
- MongoDB installed and running

## Setup Steps

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Setup MongoDB

**Option A: Local MongoDB**
```bash
# Linux
sudo systemctl start mongod

# macOS
brew services start mongodb-community

# Windows
net start MongoDB
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string
5. Update `MONGODB_URI` in `.env`

### 3. Configure Environment
```bash
# The .env file is already created, verify it contains:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/musicapp
NODE_ENV=development
```

### 4. Seed Database (Optional but Recommended)
```bash
npm run seed
```
This will populate your database with 15 music genres!

### 5. Start the Server
```bash
# Development mode (with auto-reload)
npm run dev

# OR Production mode
npm start
```

Server will start at: **http://localhost:5000**

## ✅ Test the API

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

### 2. Get All Genres
```bash
curl http://localhost:5000/api/genres
```

### 3. Search Songs from JioSaavn
```bash
# Search for "shape of you"
curl "http://localhost:5000/api/songs/search?query=shape%20of%20you&limit=5"

# Search for "dilbar"
curl "http://localhost:5000/api/songs/search?query=dilbar&limit=5"
```

### 4. Get Trending Songs
```bash
curl "http://localhost:5000/api/songs/trending?language=english"
```

### 5. Create a Playlist
```bash
curl -X POST http://localhost:5000/api/playlists \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Workout Mix",
    "description": "High energy songs for gym",
    "creator": "TestUser",
    "isPublic": true
  }'
```

## 🎯 Common Workflows

### Adding Songs to Database

1. **Search for a song:**
```bash
curl "http://localhost:5000/api/songs/search?query=your_song_name"
```

2. **Copy the `jiosaavnId` from the response**

3. **Add to database:**
```bash
curl -X POST http://localhost:5000/api/songs/add-from-jiosaavn \
  -H "Content-Type: application/json" \
  -d '{"jiosaavnId": "PASTE_ID_HERE"}'
```

4. **Verify it was added:**
```bash
curl http://localhost:5000/api/songs
```

### Creating and Managing Playlists

1. **Create a playlist (save the returned `_id`):**
```bash
curl -X POST http://localhost:5000/api/playlists \
  -H "Content-Type: application/json" \
  -d '{"name": "Chill Vibes", "creator": "User123"}'
```

2. **Add a song to playlist:**
```bash
curl -X POST http://localhost:5000/api/playlists/PLAYLIST_ID/songs \
  -H "Content-Type: application/json" \
  -d '{"songId": "SONG_ID"}'
```

3. **Get playlist with all songs:**
```bash
curl http://localhost:5000/api/playlists/PLAYLIST_ID
```

## 🔧 Troubleshooting

### MongoDB Connection Failed
```bash
# Check if MongoDB is running
sudo systemctl status mongod  # Linux
brew services list  # macOS

# Check MongoDB logs
tail -f /var/log/mongodb/mongod.log
```

### Port 5000 Already in Use
```bash
# Change PORT in .env to 5001 or another port
PORT=5001

# OR kill the process using port 5000
lsof -ti:5000 | xargs kill
```

### Dependencies Installation Failed
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📱 Connect to React Native App

Update your React Native app's API endpoint:

```javascript
// In your React Native app
const API_BASE_URL = 'http://localhost:5000/api';

// For Android emulator, use:
const API_BASE_URL = 'http://10.0.2.2:5000/api';

// For physical device, use your computer's IP:
const API_BASE_URL = 'http://192.168.1.XXX:5000/api';
```

## 🎉 You're All Set!

Your music backend is now running! You can:
- Search songs from JioSaavn
- Add songs to your database
- Create playlists
- Manage artists and genres
- Build your music streaming app!

## 📚 Next Steps

1. Read the full [README.md](README.md) for detailed API documentation
2. Test all endpoints using Postman or Thunder Client
3. Connect your frontend application
4. Add authentication for production use

---

**Need help?** Check the main README.md or create an issue!

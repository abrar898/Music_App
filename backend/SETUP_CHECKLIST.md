# ✅ Music App Backend - Setup Checklist

Follow this checklist to get your music application backend up and running!

---

## 📋 Pre-Installation Checklist

- [ ] **Node.js installed** (v14 or higher)
  ```bash
  node --version
  ```

- [ ] **npm installed**
  ```bash
  npm --version
  ```

- [ ] **Git installed** (optional)
  ```bash
  git --version
  ```

---

## 🗄️ MongoDB Setup

Choose ONE option:

### Option A: Local MongoDB ⚡ (Recommended for Development)

- [ ] **Install MongoDB**
  - Follow instructions in `MONGODB_INSTALLATION.md`
  
- [ ] **Start MongoDB service**
  ```bash
  # Linux
  sudo systemctl start mongod
  sudo systemctl enable mongod
  
  # macOS
  brew services start mongodb-community
  
  # Windows
  net start MongoDB
  ```

- [ ] **Verify MongoDB is running**
  ```bash
  sudo systemctl status mongod  # Linux/macOS
  mongosh  # Should connect to MongoDB shell
  ```

### Option B: MongoDB Atlas ☁️ (Cloud - Free)

- [ ] **Create MongoDB Atlas account**
  - Visit: https://www.mongodb.com/cloud/atlas/register

- [ ] **Create free cluster** (M0 - Free tier)

- [ ] **Create database user**
  - Username: _____________
  - Password: _____________

- [ ] **Whitelist IP address**
  - For development: Allow access from anywhere (0.0.0.0/0)
  - For production: Add specific IPs

- [ ] **Copy connection string**
  - Format: `mongodb+srv://<username>:<password>@cluster.xxxxx.mongodb.net/`

- [ ] **Update `.env` file** with connection string
  ```env
  MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/musicapp?retryWrites=true&w=majority
  ```

---

## 🚀 Backend Setup

- [ ] **Navigate to backend directory**
  ```bash
  cd /home/usman/Desktop/musicapp/backend
  ```

- [ ] **Install dependencies**
  ```bash
  npm install
  ```
  ✅ Should see: "added 140 packages"

- [ ] **Verify `.env` file exists**
  ```bash
  cat .env
  ```
  Should contain:
  ```
  PORT=5000
  MONGODB_URI=mongodb://localhost:27017/musicapp
  NODE_ENV=development
  ```

- [ ] **Verify all files are created**
  ```bash
  ls -la src/
  ```
  Should see:
  - config/
  - controllers/
  - models/
  - routes/
  - services/
  - server.js
  - seed.js

---

## 🌱 Database Seeding

- [ ] **Run seed script**
  ```bash
  npm run seed
  ```
  ✅ Should see: "✅ 15 genres created successfully!"

- [ ] **Verify genres were created**
  - Open MongoDB Compass or mongosh
  - Check `musicapp` database
  - Should have `genres` collection with 15 documents

---

## ▶️ Start the Server

- [ ] **Start development server**
  ```bash
  npm run dev
  ```
  ✅ Should see:
  ```
  ✅ MongoDB Connected: localhost
  📊 Database Name: musicapp
  🚀 Server running on port 5000
  ```

- [ ] **Keep server running** (don't close this terminal)

---

## 🧪 API Testing

### Test 1: Health Check

- [ ] **Open new terminal** and run:
  ```bash
  curl http://localhost:5000/api/health
  ```
  ✅ Should return:
  ```json
  {
    "success": true,
    "status": "healthy",
    "timestamp": "...",
    "database": "connected"
  }
  ```

### Test 2: Get Genres

- [ ] **Get all genres**
  ```bash
  curl http://localhost:5000/api/genres
  ```
  ✅ Should return 15 genres with colors and popularity

### Test 3: Search Songs from JioSaavn

- [ ] **Search for a song**
  ```bash
  curl "http://localhost:5000/api/songs/search?query=shape%20of%20you&limit=5"
  ```
  ✅ Should return search results with songs

### Test 4: Get Trending Songs

- [ ] **Get trending songs**
  ```bash
  curl "http://localhost:5000/api/songs/trending?language=english"
  ```
  ✅ Should return trending music data

### Test 5: Create a Playlist

- [ ] **Create a test playlist**
  ```bash
  curl -X POST http://localhost:5000/api/playlists \
    -H "Content-Type: application/json" \
    -d '{
      "name": "Test Playlist",
      "description": "My first playlist",
      "creator": "TestUser"
    }'
  ```
  ✅ Should return created playlist with `_id`

---

## 📱 React Native Integration

- [ ] **Read integration guide**
  - Open `REACT_NATIVE_INTEGRATION.md`

- [ ] **Find your computer's IP address**
  ```bash
  # macOS/Linux
  ifconfig | grep "inet " | grep -v 127.0.0.1
  
  # Windows
  ipconfig
  ```
  My IP: _____________

- [ ] **Create API config in React Native app**
  - Create `config/api.js`
  - Set correct IP for Android: `http://10.0.2.2:5000/api`
  - Set correct IP for iOS: `http://localhost:5000/api`
  - Set correct IP for device: `http://YOUR_IP:5000/api`

- [ ] **Create API service file**
  - Copy code from `REACT_NATIVE_INTEGRATION.md`
  - Create `services/musicApi.js`

- [ ] **Test connection from React Native**
  - Create test screen
  - Call health check endpoint
  - Verify successful response

---

## 🎯 Advanced Testing (Optional)

### Using Postman

- [ ] **Install Postman**
  - Download from: https://www.postman.com/downloads/

- [ ] **Import collection**
  - Open Postman
  - Click "Import"
  - Select `Music_App_API.postman_collection.json`

- [ ] **Test all endpoints**
  - Health Check ✅
  - Songs - Search ✅
  - Songs - Trending ✅
  - Playlists - Create ✅
  - Playlists - Get All ✅
  - Artists - Search ✅
  - Genres - Get All ✅

---

## 🎵 Complete Workflow Test

Test the complete flow:

- [ ] **1. Search for a song**
  ```bash
  curl "http://localhost:5000/api/songs/search?query=dilbar&limit=3"
  ```
  Copy a `jiosaavnId` from results: _____________

- [ ] **2. Add song to database**
  ```bash
  curl -X POST http://localhost:5000/api/songs/add-from-jiosaavn \
    -H "Content-Type: application/json" \
    -d '{"jiosaavnId": "PASTE_ID_HERE"}'
  ```
  Copy the returned song `_id`: _____________

- [ ] **3. Create a playlist**
  ```bash
  curl -X POST http://localhost:5000/api/playlists \
    -H "Content-Type: application/json" \
    -d '{"name": "My Workout Mix", "creator": "User"}'
  ```
  Copy playlist `_id`: _____________

- [ ] **4. Add song to playlist**
  ```bash
  curl -X POST http://localhost:5000/api/playlists/PLAYLIST_ID/songs \
    -H "Content-Type: application/json" \
    -d '{"songId": "SONG_ID"}'
  ```
  ✅ Should show playlist with song added

- [ ] **5. Get playlist with songs**
  ```bash
  curl http://localhost:5000/api/playlists/PLAYLIST_ID
  ```
  ✅ Should show complete playlist with populated song data

---

## 📊 Database Verification

- [ ] **Open MongoDB Compass** (download from https://www.mongodb.com/products/compass)

- [ ] **Connect to database**
  - Connection string: `mongodb://localhost:27017`

- [ ] **Verify collections exist**
  - `genres` ✅ (should have 15 documents)
  - `songs` ✅ (should have songs you added)
  - `playlists` ✅ (should have playlists you created)
  - `artists` ✅ (should have artists from songs)

---

## 🎉 Final Checklist

Backend is ready when:

- [x] MongoDB is installed and running
- [x] npm dependencies are installed
- [x] Database is seeded with genres
- [x] Server starts without errors
- [x] Health check returns success
- [x] Can search songs from JioSaavn
- [x] Can create playlists
- [x] Can add songs to database
- [x] Can add songs to playlists
- [x] All collections exist in database

---

## 📚 Next Steps

1. **Start building your React Native frontend**
   - Follow `REACT_NATIVE_INTEGRATION.md`
   - Create screens for search, playlists, genres
   - Implement audio playback

2. **Customize your backend**
   - Add more genres
   - Modify schemas as needed
   - Add custom features

3. **Deploy to production** (when ready)
   - Deploy backend to cloud
   - Use MongoDB Atlas
   - Add authentication
   - Set up CI/CD

---

## 🐛 Troubleshooting

### Server won't start
- Check MongoDB is running: `sudo systemctl status mongod`
- Check port 5000 is free: `lsof -i :5000`
- Check for errors in terminal output

### Can't connect to database
- Verify MongoDB service is running
- Check connection string in `.env`
- Test connection with `mongosh`

### JioSaavn API not working
- Check internet connection
- API might be temporarily down
- Try different search queries

### React Native can't connect
- Verify server is running
- Check IP address is correct
- For Android emulator, use `10.0.2.2`
- For physical device, use computer's local IP

---

## 📞 Resources

- **README.md** - Complete API documentation
- **QUICKSTART.md** - Quick setup guide
- **PROJECT_SUMMARY.md** - Project overview
- **MONGODB_INSTALLATION.md** - MongoDB setup
- **REACT_NATIVE_INTEGRATION.md** - Frontend guide
- **example-client.js** - Code examples

---

**🎵 Congratulations! Your music streaming backend is fully set up! 🚀**

Keep this checklist handy and mark items as you complete them!

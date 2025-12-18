# 🎵 Music Application Backend

A complete RESTful backend API for a music streaming application built with Node.js, Express, MongoDB (Mongoose), and integrated with **JioSaavn API** for music streaming.

## ✨ Features

- 🎧 **Song Management** - Complete CRUD operations for songs
- 📋 **Playlist Functionality** - Create, manage, and organize playlists
- 🎤 **Artist Library** - Artist profiles with their songs and metadata
- 🎼 **Genre System** - Categorize and filter music by genre
- 🔍 **Search Integration** - Search songs, artists, and albums via JioSaavn API
- 📊 **Trending Content** - Get trending songs and recommendations
- ❤️ **Like & Follow** - Like songs, follow artists and playlists
- 🎯 **Play Count Tracking** - Track song popularity

## 🚀 Free Music API Used

This backend uses **JioSaavn API (Unofficial)** - a completely FREE API that requires NO authentication or API key!

**API Base URL:** `https://saavn.me`

### Alternative Free APIs (Optional)

- **Deezer API** - Requires free API key (https://developers.deezer.com/)
- **MusicBrainz API** - Free metadata API (https://musicbrainz.org/doc/Development)
- **TheAudioDB** - Free music metadata (https://www.theaudiodb.com/)

## 📋 Prerequisites

Before running this backend, make sure you have:

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## 🛠️ Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```

4. **Configure your `.env` file:**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/musicapp
   NODE_ENV=development
   ```

## 🗄️ Database Setup

### Option 1: Local MongoDB

1. Install MongoDB on your system
2. Start MongoDB service:
   ```bash
   sudo systemctl start mongod  # Linux
   brew services start mongodb-community  # macOS
   ```

### Option 2: MongoDB Atlas (Cloud - Free)

1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string and update `MONGODB_URI` in `.env`

## ▶️ Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### 🏠 Health Check
```
GET /                  - API info and available endpoints
GET /api/health        - Health check endpoint
```

### 🎵 Songs
```
GET    /api/songs                      - Get all songs from database
GET    /api/songs/search?query=...     - Search songs from JioSaavn API
GET    /api/songs/trending             - Get trending songs
GET    /api/songs/:id                  - Get single song
POST   /api/songs                      - Create custom song
POST   /api/songs/add-from-jiosaavn    - Add song from JioSaavn to DB
PUT    /api/songs/:id                  - Update song
DELETE /api/songs/:id                  - Delete song
POST   /api/songs/:id/like             - Like a song
```

### 📋 Playlists
```
GET    /api/playlists              - Get all playlists
GET    /api/playlists/:id          - Get single playlist
POST   /api/playlists              - Create playlist
PUT    /api/playlists/:id          - Update playlist
DELETE /api/playlists/:id          - Delete playlist
POST   /api/playlists/:id/songs    - Add song to playlist
DELETE /api/playlists/:id/songs    - Remove song from playlist
PUT    /api/playlists/:id/reorder  - Reorder songs in playlist
POST   /api/playlists/:id/follow   - Follow/unfollow playlist
```

### 🎤 Artists
```
GET    /api/artists                    - Get all artists
GET    /api/artists/search?query=...   - Search artists from JioSaavn API
GET    /api/artists/:id                - Get single artist
GET    /api/artists/:id/songs          - Get artist's songs
POST   /api/artists                    - Create artist
PUT    /api/artists/:id                - Update artist
DELETE /api/artists/:id                - Delete artist
POST   /api/artists/:id/follow         - Follow/unfollow artist
```

### 🎼 Genres
```
GET    /api/genres              - Get all genres
GET    /api/genres/:id          - Get single genre
GET    /api/genres/:id/songs    - Get songs by genre
POST   /api/genres              - Create genre
PUT    /api/genres/:id          - Update genre
DELETE /api/genres/:id          - Delete genre
```

## 📝 Example API Requests

### Search Songs from JioSaavn:
```bash
curl http://localhost:5000/api/songs/search?query=dilbar&page=1&limit=10
```

### Add Song from JioSaavn to Database:
```bash
curl -X POST http://localhost:5000/api/songs/add-from-jiosaavn \
  -H "Content-Type: application/json" \
  -d '{"jiosaavnId": "song_id_here"}'
```

### Create Playlist:
```bash
curl -X POST http://localhost:5000/api/playlists \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Awesome Playlist",
    "description": "Best songs ever",
    "creator": "User123",
    "isPublic": true
  }'
```

### Add Song to Playlist:
```bash
curl -X POST http://localhost:5000/api/playlists/{playlistId}/songs \
  -H "Content-Type: application/json" \
  -d '{"songId": "song_id_here"}'
```

## 🗂️ Database Schema

### Song Model
- title, artist (ref), album, duration
- genre (ref), releaseYear, coverArtUrl, audioUrl
- jiosaavnId, deezerId (external API references)
- playCount, likes, language, explicit

### Artist Model
- name, bio, imageUrl
- genres (refs), jiosaavnId, deezerId
- socialLinks (spotify, instagram, twitter, website)
- followers, verified

### Genre Model
- name, description, imageUrl, color
- popularity (0-100)

### Playlist Model
- name, description, coverImageUrl, creator
- songs (array of song refs with addedAt timestamp)
- isPublic, collaborative, followers
- autoGeneratedType (genre, artist, mood, decade)

## 🔧 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   ├── Song.js              # Song schema
│   │   ├── Artist.js            # Artist schema
│   │   ├── Genre.js             # Genre schema
│   │   └── Playlist.js          # Playlist schema
│   ├── controllers/
│   │   ├── songController.js     # Song business logic
│   │   ├── playlistController.js # Playlist business logic
│   │   ├── artistController.js   # Artist business logic
│   │   └── genreController.js    # Genre business logic
│   ├── routes/
│   │   ├── songRoutes.js         # Song endpoints
│   │   ├── playlistRoutes.js     # Playlist endpoints
│   │   ├── artistRoutes.js       # Artist endpoints
│   │   └── genreRoutes.js        # Genre endpoints
│   ├── services/
│   │   └── jiosaavnService.js    # JioSaavn API integration
│   └── server.js                 # Main application file
├── .env                          # Environment variables
├── .env.example                  # Environment template
├── .gitignore                    # Git ignore rules
├── package.json                  # Dependencies
└── README.md                     # This file
```

## 🧪 Testing the API

You can test the API using:
- **Postman** - Import endpoints and test
- **cURL** - Command line testing
- **Thunder Client** - VS Code extension
- **Insomnia** - API testing tool

## 🔐 Security Notes

- This is a development setup. For production:
  - Add authentication (JWT)
  - Add rate limiting
  - Implement input validation
  - Use HTTPS
  - Add API key authentication for sensitive operations

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **dotenv** - Environment variable management
- **cors** - Cross-origin resource sharing
- **axios** - HTTP client for API calls
- **body-parser** - Request body parsing
- **express-validator** - Input validation

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

MIT License - Feel free to use this project for learning and development.

## 🎯 Next Steps

1. Install and run MongoDB
2. Install dependencies: `npm install`
3. Configure `.env` file
4. Start server: `npm run dev`
5. Test endpoints using Postman or cURL
6. Connect your frontend React Native app!

## 🐛 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check your connection string in `.env`
- Verify MongoDB port (default: 27017)

### Port Already in Use
- Change PORT in `.env` file
- Kill process using port: `lsof -ti:5000 | xargs kill`

### JioSaavn API Errors
- Check your internet connection
- API might be temporarily down
- Try alternative endpoints or APIs

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Happy Coding! 🎵🎧**

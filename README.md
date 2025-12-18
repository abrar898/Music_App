# 🎵 SonicStream - Premium Music Experience

SonicStream is a high-end, modern music streaming application built with **React Native (Expo)** and a robust **Node.js/Express** backend. It features a stunning **Glassmorphism UI**, vibrant gradients, and a seamless user experience inspired by premium music platforms.

---

## ✨ Key Features

### 🎨 Stunning UI/UX
- **Glassmorphism Design**: Semi-transparent elements with blurred backgrounds for a premium feel.
- **Dynamic Gradients**: Vibrant, high-contrast color palettes that bring the app to life.
- **Micro-animations**: Smooth transitions and interactive hover effects.
- **Dark Mode**: A deep, immersive dark theme optimized for OLED displays.

### 🎧 Music Experience
- **Immersive Player**: Full-screen player with dynamic backgrounds based on album art.
- **Mini Player**: Persistent playback control across all screens.
- **Playlist Management**: Create, manage, and add songs to custom playlists.
- **Smart Search**: Find your favorite tracks and browse by genre/category.
- **Local & Remote Streaming**: Seamlessly stream music from the backend server.

### 🔐 Security & Backend
- **Firebase Authentication**: Secure user login and registration.
- **RESTful API**: Robust backend built with Express and MongoDB.
- **Static File Serving**: Efficient delivery of high-quality audio and cover art.

---

## 📸 Screenshots

<div align="center">
  <img src="screenshots/home.png" width="250" alt="Home Screen" />
  <img src="screenshots/search.png" width="250" alt="Search Screen" />
  <img src="screenshots/player.png" width="250" alt="Player Screen" />
</div>

---

## 🚀 Tech Stack

### Frontend
- **React Native** (Expo)
- **React Navigation** (Stack & Tabs)
- **Expo AV** (Audio Playback)
- **Expo Linear Gradient**
- **Context API** (State Management)

### Backend
- **Node.js** & **Express**
- **MongoDB** (Mongoose)
- **Firebase Auth** (Server-side verification)
- **Axios**

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16+)
- Expo Go app on your mobile device
- MongoDB instance (Local or Atlas)

### 1. Clone the Repository
```bash
git clone https://github.com/abrar898/Music_App.git
cd Music_App
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ..
npm install
```
Update the `BASE_URL` in `services/api.js` to your machine's local IP address.

Start the Expo server:
```bash
npx expo start
```

---

## 📂 Project Structure

```text
├── backend/                # Express server & MongoDB models
│   ├── src/
│   │   ├── controllers/    # Business logic
│   │   ├── models/         # Mongoose schemas
│   │   └── routes/         # API endpoints
├── components/             # Reusable UI components (MiniPlayer, etc.)
├── context/                # Player state management
├── screens/                # Main application screens
├── services/               # API integration layer
├── constants/              # Theme & configuration
└── App.js                  # Main entry point & Navigation
```

---

## 📄 License
This project is licensed under the MIT License.

## 👨‍💻 Author
**Muhammad Abrar Ahmad**
- GitHub: [@abrar898](https://github.com/abrar898)

---
<div align="center">
  Made with ❤️ for the ultimate music experience
</div>

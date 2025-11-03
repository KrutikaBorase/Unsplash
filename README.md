# 🖼️ Unsplash Image Search - MERN Stack with OAuth

A full-stack web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring OAuth authentication and Unsplash API integration. Users can search for high-quality images, view top searches across all users, and maintain their personal search history.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue)
![OAuth](https://img.shields.io/badge/Auth-OAuth%202.0-green)
![Unsplash API](https://img.shields.io/badge/API-Unsplash-orange)

## 📋 Features

- **OAuth Authentication**: Login with Google, Facebook, or GitHub using Passport.js
- **Image Search**: Search millions of high-quality images from Unsplash
- **Top Searches Banner**: View the 5 most popular search terms across all users
- **Multi-Select Grid**: 4-column responsive grid with checkbox selection
- **Selection Counter**: Dynamic counter showing number of selected images
- **Personal Search History**: View your past searches with timestamps
- **Responsive Design**: Mobile-friendly interface that works on all devices

## 🏗️ Project Structure

```
krutika/
├── client/                      # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── ImageGrid.js
│   │   │   ├── ImageGrid.css
│   │   │   ├── PrivateRoute.js
│   │   │   ├── SearchBar.js
│   │   │   ├── SearchBar.css
│   │   │   ├── SearchHistory.js
│   │   │   ├── SearchHistory.css
│   │   │   ├── TopSearches.js
│   │   │   └── TopSearches.css
│   │   ├── contexts/          # React context providers
│   │   │   └── AuthContext.js
│   │   ├── pages/             # Page components
│   │   │   ├── Dashboard.js
│   │   │   ├── Dashboard.css
│   │   │   ├── Login.js
│   │   │   └── Login.css
│   │   ├── services/          # API services
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── server/                      # Express backend
│   ├── config/                 # Configuration files
│   │   ├── db.js              # MongoDB connection
│   │   └── passport.js        # Passport OAuth strategies
│   ├── middleware/            # Custom middleware
│   │   └── auth.js            # Authentication middleware
│   ├── models/                # MongoDB models
│   │   ├── User.js
│   │   └── Search.js
│   ├── routes/                # API routes
│   │   ├── auth.js            # Authentication routes
│   │   └── api.js             # Main API routes
│   ├── services/              # External services
│   │   └── unsplash.js        # Unsplash API integration
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Entry point
│
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)
- Unsplash API Account
- OAuth App credentials (Google, Facebook, GitHub)

### Environment Setup

#### 1. Unsplash API Key
1. Visit [Unsplash Developers](https://unsplash.com/developers)
2. Create a new application
3. Copy the Access Key

#### 2. Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:5000/auth/google/callback`

#### 3. Facebook OAuth
1. Visit [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add Facebook Login product
4. Set Valid OAuth Redirect URIs: `http://localhost:5000/auth/facebook/callback`

#### 4. GitHub OAuth
1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Create a new OAuth App
3. Set Authorization callback URL: `http://localhost:5000/auth/github/callback`

### Installation

#### Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Edit .env file with your credentials
# Update the following:
# - MONGODB_URI
# - SESSION_SECRET
# - UNSPLASH_ACCESS_KEY
# - GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET
# - FACEBOOK_APP_ID and FACEBOOK_APP_SECRET
# - GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET

# Start the server
npm run dev
```

The server will run on `http://localhost:5000`

#### Frontend Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Start the development server
npm start
```

The client will run on `http://localhost:3000`

### MongoDB Setup

#### Option 1: Local MongoDB
```bash
# Install MongoDB locally
# Start MongoDB service
mongod

# The server will connect to: mongodb://localhost:27017/unsplash-search
```

#### Option 2: MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get connection string
4. Update `MONGODB_URI` in server `.env`

## 📡 API Endpoints

### Authentication Routes

#### Google OAuth
```
GET /auth/google
GET /auth/google/callback
```

#### Facebook OAuth
```
GET /auth/facebook
GET /auth/facebook/callback
```

#### GitHub OAuth
```
GET /auth/github
GET /auth/github/callback
```

#### Logout
```
GET /auth/logout
```

#### Get Current User
```
GET /auth/current-user
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "displayName": "John Doe",
    "avatar": "https://avatar-url.com",
    "provider": "google"
  }
}
```

### API Routes (Protected - Requires Authentication)

#### Get Top Searches
```
GET /api/top-searches
```

**Response:**
```json
{
  "success": true,
  "data": [
    { "term": "nature", "count": 45 },
    { "term": "technology", "count": 32 },
    { "term": "food", "count": 28 },
    { "term": "travel", "count": 21 },
    { "term": "business", "count": 18 }
  ]
}
```

#### Search Images
```
POST /api/search
Content-Type: application/json

{
  "term": "nature",
  "page": 1,
  "perPage": 20
}
```

**Response:**
```json
{
  "success": true,
  "message": "You searched for \"nature\"",
  "data": {
    "total": 10000,
    "totalPages": 500,
    "results": [
      {
        "id": "abc123",
        "description": "Beautiful landscape",
        "urls": {
          "raw": "...",
          "full": "...",
          "regular": "...",
          "small": "...",
          "thumb": "..."
        },
        "user": {
          "name": "John Photographer",
          "username": "johnphoto",
          "profile": "https://unsplash.com/@johnphoto"
        },
        "width": 4000,
        "height": 3000,
        "color": "#2C5F2D",
        "likes": 234
      }
    ]
  }
}
```

#### Get Search History
```
GET /api/history?page=1&limit=50
```

**Response:**
```json
{
  "success": true,
  "data": {
    "searches": [
      {
        "term": "nature",
        "timestamp": "2025-11-02T10:30:00.000Z"
      },
      {
        "term": "technology",
        "timestamp": "2025-11-02T09:15:00.000Z"
      }
    ],
    "pagination": {
      "total": 125,
      "page": 1,
      "pages": 3
    }
  }
}
```

## 🧪 Testing with cURL

### Test Authentication Status
```bash
curl -X GET http://localhost:5000/auth/current-user \
  --cookie-jar cookies.txt \
  --cookie cookies.txt
```

### Test Top Searches (Public)
```bash
curl -X GET http://localhost:5000/api/top-searches
```

### Test Search (Requires Login)
```bash
curl -X POST http://localhost:5000/api/search \
  -H "Content-Type: application/json" \
  -d "{\"term\":\"nature\"}" \
  --cookie cookies.txt
```

### Test Search History (Requires Login)
```bash
curl -X GET "http://localhost:5000/api/history?page=1&limit=10" \
  --cookie cookies.txt
```

## 📸 Screenshots & Visual Proof

### Authentication Flow
- OAuth login page with Google, Facebook, and GitHub buttons
- Seamless redirect after successful authentication

### Top Searches Banner
- Displays 5 most popular search terms
- Shows search count for each term
- Gradient background with modern design

### Search & Results
- Clean search bar interface
- "You searched for X -- N results" message
- 4-column responsive grid layout
- Hover effects on images
- Checkbox overlay for multi-select

### Multi-Select Counter
- Dynamic counter: "Selected: X images"
- Updates in real-time as images are selected
- Prominent display above the grid

### Search History
- Scrollable list of past searches
- Relative timestamps ("2 hours ago", "1 day ago")
- Clean, organized display

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Passport.js** - Authentication middleware
- **Express Session** - Session management

### APIs & Services
- **Unsplash API** - Image search
- **Google OAuth 2.0** - Google authentication
- **Facebook OAuth** - Facebook authentication
- **GitHub OAuth** - GitHub authentication

## 🔐 Security Features

- Session-based authentication with secure cookies
- CORS configuration for cross-origin requests
- Environment variables for sensitive data
- OAuth 2.0 for secure third-party authentication
- MongoDB session store for persistent sessions
- HTTPS-ready for production deployment

## 🎨 UI/UX Features

- Modern gradient design
- Responsive layout (mobile, tablet, desktop)
- Loading states and spinners
- Error handling and user feedback
- Smooth animations and transitions
- Accessible components
- Clean and intuitive interface

## 📦 Dependencies

### Server Dependencies
- express - Web framework
- mongoose - MongoDB ODM
- passport - Authentication
- passport-google-oauth20 - Google OAuth strategy
- passport-facebook - Facebook OAuth strategy
- passport-github2 - GitHub OAuth strategy
- express-session - Session middleware
- connect-mongo - MongoDB session store
- cors - CORS middleware
- axios - HTTP client (for Unsplash API)
- dotenv - Environment variables

### Client Dependencies
- react - UI library
- react-dom - React DOM renderer
- react-router-dom - Routing
- axios - HTTP client

## 🚢 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Update environment variables in production
2. Set `NODE_ENV=production`
3. Update `CLIENT_URL` to production URL
4. Update OAuth callback URLs to production domain
5. Use MongoDB Atlas for database

### Frontend Deployment (Vercel/Netlify)

1. Build the production bundle: `npm run build`
2. Update API URL to production backend
3. Deploy the `build` folder

## 🤝 Contributing

This is a project for educational purposes. Feel free to fork and modify!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a comprehensive MERN stack demonstration project.

## 🙏 Acknowledgments

- [Unsplash](https://unsplash.com/) for the amazing image API
- [Passport.js](http://www.passportjs.org/) for OAuth integration
- OAuth providers (Google, Facebook, GitHub)

---

**Note**: Remember to keep your `.env` files secure and never commit them to version control. Always use `.env.example` as a template.

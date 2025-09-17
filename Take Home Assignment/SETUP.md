# MovieDB - Full-Stack Movie Application

A modern, responsive movie database application built with React, Express, and Tailwind CSS.

## Features

- **Responsive Design**: 4 columns on desktop, 1 column on mobile
- **Movie List**: Displays title, tagline, and rating for each movie
- **Movie Details**: Complete movie information with proper formatting
- **Modern UI**: Built with Tailwind CSS for a clean, professional look
- **Real-time Data**: Loads from JSON metadata file

## Tech Stack

- **Frontend**: React 16.12.0, React Router, Tailwind CSS
- **Backend**: Node.js, Express
- **Data**: JSON file with 1000+ movies

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run development
   ```
   This will start both the React frontend (port 3000) and Express backend (port 3001).

3. **Access the Application**:
   - Open your browser and go to `http://localhost:3000`
   - The frontend will automatically proxy API requests to the backend

## Available Scripts

- `npm run development` - Start both frontend and backend in development mode
- `npm run production` - Build and serve the production version
- `npm run client` - Start only the React development server
- `npm run server` - Start only the Express server
- `npm run build` - Build the React app for production

## API Endpoints

- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get a specific movie by ID
- `GET /api/ping` - Health check endpoint

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header
│   ├── MovieList.js       # Movie grid component
│   └── MovieDetail.js     # Individual movie page
├── utils/
│   └── dateUtils.js       # Date and time formatting utilities
├── App.js                 # Main app with routing
└── index.js              # React entry point

server/
├── server.js             # Express server
└── movies_metadata.json  # Movie data (1000+ movies)
```

## Features Implemented

✅ **Backend**:
- Real movie data loading from JSON
- RESTful API endpoints
- CORS support for development
- Error handling

✅ **Frontend**:
- Responsive movie grid (4 cols desktop, 1 col mobile)
- Movie detail pages with all fields
- Navigation between list and detail views
- Loading states and error handling
- Modern UI with Tailwind CSS

✅ **Data Formatting**:
- Localized date formatting
- Runtime in hours and minutes
- Star ratings display
- Proper text truncation

## Responsive Breakpoints

- **Mobile**: 1 column (default)
- **Small**: 2 columns (sm: 640px+)
- **Large**: 3 columns (lg: 1024px+)
- **Extra Large**: 4 columns (xl: 1280px+)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

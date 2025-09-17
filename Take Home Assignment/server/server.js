const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

// Load movies data
let moviesData = [];
try {
  const moviesFile = fs.readFileSync(path.join(__dirname, "movies_metadata.json"), "utf8");
  moviesData = JSON.parse(moviesFile);
  console.log(`❇️ Loaded ${moviesData.length} movies from metadata file`);
} catch (error) {
  console.error("❌ Error loading movies data:", error);
}

// Enable CORS for development
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// A test route to make sure the server is up.
app.get("/api/ping", (request, response) => {
  console.log("❇️ Received GET request to /api/ping");
  response.send("pong!");
});

// Get all movies
app.get("/api/movies", (request, response) => {
  console.log("❇️ Received GET request to /api/movies");
  response.json({ data: moviesData });
});

// Get single movie by ID
app.get("/api/movies/:id", (request, response) => {
  const movieId = parseInt(request.params.id);
  console.log(`❇️ Received GET request to /api/movies/${movieId}`);
  
  const movie = moviesData.find(m => m.id === movieId);
  if (movie) {
    response.json({ data: movie });
  } else {
    response.status(404).json({ error: "Movie not found" });
  }
});

// Express port-switching logic
let port;
console.log("❇️ NODE_ENV is", process.env.NODE_ENV);
if (process.env.NODE_ENV === "production") {
  port = process.env.PORT || 3000;
  app.use(express.static(path.join(__dirname, "../build")));
  app.get("*", (request, response) => {
    response.sendFile(path.join(__dirname, "../build", "index.html"));
  });
} else {
  port = 3001;
  console.log("⚠️ Not seeing your changes as you develop?");
  console.log(
    "⚠️ Do you need to set 'start': 'npm run development' in package.json?"
  );
}

// Start the listener!
const listener = app.listen(port, () => {
  console.log("❇️ Express server is running on port", listener.address().port);
});

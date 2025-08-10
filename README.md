# MoviesDatabase API – Notes

## API Overview
MoviesDatabase is a movie and TV metadata API distributed via RapidAPI. It exposes search and detail endpoints for titles and people, returning JSON with fields like titles, years, genres, cast and crew, and often extras such as trailers and awards. It is designed for quick lookups and discovery flows, and is accessible with standard HTTP requests and RapidAPI headers.

## Version
The MoviesDatabase API on RapidAPI does not advertise a versioned base path. As of this writing, the documentation and playground describe the service without an explicit version string.

## Available Endpoints
Commonly used endpoints include:

- `GET /search/titles` – free-text search for movie and TV titles. Example query parameter: `?query=Inception`. Returns a list in `results`.  
- Detail and auxiliary endpoints are available via the MoviesDatabase playground on RapidAPI (titles, people, trailers, awards and similar data). Exact paths can vary, but the collection covers movies, TV shows and actors.

> Note: Endpoint naming on RapidAPI sometimes differs between providers. Always confirm exact paths and parameters in the provider’s “Endpoints” or “Playground” tab for MoviesDatabase.

## Request and Response Format
### Request
- **Method:** `GET` (search and many reads)  
- **Base URL (example):** `https://movie-database.p.rapidapi.com`  
- **Endpoint (example):** `/search/titles`  
- **Query params:** `query=<search text>`  
- **Headers:**  
  - `x-rapidapi-host: movie-database.p.rapidapi.com`  
  - `x-rapidapi-key: <YOUR_RAPIDAPI_KEY>`  

Example:
```http
GET https://movie-database.p.rapidapi.com/search/titles?query=Inception
x-rapidapi-host: movie-database.p.rapidapi.com
x-rapidapi-key: YOUR_KEY


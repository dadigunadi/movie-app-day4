import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const searchMovies = async () => {
    if (!query) return;

    const url = `https://www.omdbapi.com/?apikey=97f86f62&s=${query}`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.Search) {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Movie Search 🎬</h1>

      <input
        type="text"
        placeholder="Search movie..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "10px", width: "60%", borderRadius: "6px" }}
      />

      <button
        onClick={searchMovies}
        style={{
          marginLeft: "10px",
          padding: "10px 16px",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      <div 
  style={{
    marginTop: "40px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
    gap: "20px",
    padding: "10px"
  }}
>
  {movies.map((movie) => (
    <div 
      key={movie.imdbID} 
      style={{
        background: "white",
        padding: "12px",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center"
      }}
    >
      <img 
        src={movie.Poster} 
        alt={movie.Title} 
        style={{ width: "100%", borderRadius: "6px" }} 
      />
      <h3 style={{ fontSize: "16px", marginTop: "10px" }}>{movie.Title}</h3>
      <p style={{ color: "#555" }}>{movie.Year}</p>
    </div>
  ))}
</div>
    </div>
  );
}

export default App;
import MovieCard from "../components/MovieCard"
import { useState, useEffect } from "react"
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css"

function Home(){
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, SetError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            } catch (err){
                console.log(err);
                SetError("Failed to load Movies...")
            } 
            finally {
                setLoading(false)
            }
        }

        loadPopularMovies()
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return

        setLoading(true)

        if (loading) return

        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            SetError(null)
        } catch (err){
            console.log(err)      
            SetError("Falied to search movies...")
        } finally {
            setLoading(false)
        }

        // setSearchQuery("")

    };

    return (<div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" placeholder="Search for movies.." className="search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
            <button type="submit" className="search-button">Search</button>
        </form>
        {error && <div className="error-message">{error}</div>}
        {loading ? (<div className="loading">Loading...</div>) : (
        <div className="movies-grid">
            {movies.map((movie) =>
                (
                <MovieCard movie={movie} key={movie.id} /> 
                ))}
        </div>
        )}
    </div>
    );
}

export default Home
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { useState } from "react";
import { Container } from "react-bootstrap";
import Filter from "./Filter";
import MovieList from "./MovieList";
import MovieInfo from "./MovieInfo";

function App() {
	const [movies, setMovies] = useState([
		{
			title: "Interstellar",
			description:
				"When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
			posterURL:
				"https://m.media-amazon.com/images/I/91obuWzA3XL._UF894,1000_QL80_.jpg",
			rating: 8.7,
			trailerURL: "https://www.youtube.com/embed/zSWdZVtXT7E",
		},
		{
			title: "The Dark Knight",
			description:
				"When a menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman, James Gordon and Harvey Dent must work together to put an end to the madness",
			posterURL:
				"https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg",
			rating: 9.1,
			trailerURL: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
		},

		{
			title: "Avengers",
			description:
				"Earth's mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.",
			posterURL:
				"https://m.media-amazon.com/images/I/71eHZFw+GlL._UF894,1000_QL80_.jpg",
			rating: 8,
			trailerURL: "https://www.youtube.com/watch?v=SODzP0b7DE4",
		},
		{
			title: "Oppenheimer",
			description:
				"A dramatization of the life story of J. Robert Oppenheimer, the physicist who had a large hand in the development of the atomic bombs that brought an end to World War II.",
			posterURL:
				"https://www.indiewire.com/wp-content/uploads/2023/12/Oppenheimer-Posters.jpg?w=750",
			rating: 8.3,
			trailerURL: "https://www.youtube.com/watch?v=uYPbbksJxIg",
		},

		{
			title: "John Wick",
			description:
				"John Wick is a former hitman grieving the loss of his true love. When his home is broken into, robbed, and his dog killed, he is forced to return to action ",
			posterURL:
				"https://m.media-amazon.com/images/M/MV5BMTU2NjA1ODgzMF5BMl5BanBnXkFtZTgwMTM2MTI4MjE@._V1_FMjpg_UX1000_.jpg",
			rating: 7.5,
			trailerURL: "https://www.youtube.com/watch?v=C0BMx-qxsP4",
		},
		{
			title: "The Irishman",
			description:
				"In the 1950s, truck driver Frank Sheeran gets involved with Russell Bufalino and his Pennsylvania crime family",
			posterURL:
				"https://i.pinimg.com/736x/cd/a2/40/cda2402a3a6a9eabafd0aab6bc096c8e.jpg",
			rating: 7.8,
			trailerURL:
				"https://www.youtube.com/watch?v=WHXxVmeGQUc&pp=ygUMdGhlIGlyaXNobWFu",
		},
	]);
	const [titleFilter, setTitleFilter] = useState("");
	const [rateFilter, setRateFilter] = useState(0);

	const addMovie = (newMovie) => {
		setMovies([...movies, newMovie]);
	};

	const filteredMovies = movies.filter(
		(movie) =>
			movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
			movie.rating >= rateFilter
	);
	return (
		<Container style={{ padding: "2rem" }}>
			<h1
				className="mb-4 text-center"
				style={{
					fontFamily: "'Cinzel', serif",
					background: "linear-gradient(90deg, #FFF8E7, #FFEAA0)", // cream to gold
					WebkitBackgroundClip: "text",
					WebkitTextFillColor: "transparent",
					textShadow: "3px 3px 8px rgba(0,0,0,0.5)",
					fontWeight: "700",
					fontSize: "5rem",
					letterSpacing: "2px",
				}}>
				🎬 My Movie App
			</h1>
			<Filter
				setTitleFilter={setTitleFilter}
				setRateFilter={setRateFilter}
				addMovie={addMovie}
			/>
			<Router>
				<Routes>
					<Route path="/" element={<MovieList movies={filteredMovies} />} />
					<Route path="/movie/:title" element={<MovieInfo movies={movies} />} />
				</Routes>
			</Router>
		</Container>
	);
}

export default App;

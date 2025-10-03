import React from "react";
import { Card, Button } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const MovieInfo = ({ movies }) => {
	const { title } = useParams();
	const movie = movies.find((m) => m.title === title);

	if (!movie) return <h2> Movie not found ! </h2>;
	return (
		<Card>
			<Card.Body
				style={{
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
                    gap: "10px",
				}}>
				<Card.Title> {movie.title} </Card.Title>

				<Card.Subtitle> {movie.description} </Card.Subtitle>
				<iframe
					width="560"
					height="315"
					src={movie.trailerURL}
					title={`${movie.title} Trailer`}
					frameBorder="0"
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
					allowFullScreen></iframe>
			</Card.Body>
			<Card.Footer style={{
                marginRight: "5px",
            }}>
				<Button as={Link} to="/" variant="success" size="sm">
					🔙 Back Home
				</Button>
			</Card.Footer>
		</Card>
	);
};

export default MovieInfo;

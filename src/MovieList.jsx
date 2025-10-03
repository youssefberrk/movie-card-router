import React from "react";
import MovieCard from "./MovieCard";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function MovieList({ movies }) {
	return (
		<Container>
			<Row className="g-4">
				{movies.map((movie) => (
					<Col
						key={movie.title}
						xs={12}
						sm={6}
						md={4}
						style={{
							display: "flex",
							flexDirection: "column",
						}}>
						<MovieCard movie={movie} />
						<Card.Footer className="text-start">
							<Button
								as={Link}
								to={`/movie/${movie.title}`}
								variant="success"
								size="sm">
								View Info ...
							</Button>
						</Card.Footer>
					</Col>
				))}
			</Row>
		</Container>
	);
}

export default MovieList;

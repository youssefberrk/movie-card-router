import React from "react";
import MovieCard from "./MovieCard";
import { Container, Row, Col } from "react-bootstrap";

function MovieList({ movies }) {
	return (
		<Container>
			<Row className="g-4">
				{movies.map((movie, index) => (
					<Col key={index} xs={12} sm={6} md={4} className="d-flex">
						<MovieCard movie={movie} />
					</Col>
				))}
			</Row>
		</Container>
	);
}

export default MovieList;

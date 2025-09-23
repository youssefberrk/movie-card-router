import React, { useState } from "react";
import { Col, Form, Row, Button } from "react-bootstrap";

const Filter = ({ setTitleFilter, setRateFilter, addMovie }) => {
	const [newMovie, setNewMovie] = useState({
		title: "",
		description: "",
		posterURL: "",
		rating: 0,
	});
	return (
		<div
			className="p-3 mb-4"
			style={{
				backgroundColor: "rgba(60, 40, 20, 0.85)", // dark brown
				borderRadius: "10px",
				color: "#F5E6C8", // cream text
			}}>
			<h3 style={{ fontFamily: "'Cinzel', serif" }}>Filter Movies</h3>
			<Form className="mb-4">
				<Row className="mb-3">
					<Col>
						<Form.Control
							type="text"
							placeholder="Search by title"
                            className="cinema-input"
							onChange={(e) => setTitleFilter(e.target.value)}
							style={{
								backgroundColor: "#4b2e1c",
								color: "#F5E6C8",
								border: "1px solid #D2B48C",
								fontFamily: "'Cinzel', serif",
							}}
						/>
					</Col>
					<Col>
						<Form.Control
							type="number"
							min="0"
							max="5"
							placeholder="Minimum rating"
                            className="cinema-input"
							onChange={(e) => setRateFilter(Number(e.target.value))}
							style={{
								backgroundColor: "#4b2e1c",
								color: "#F5E6C8",
								border: "1px solid #D2B48C",
								fontFamily: "'Cinzel', serif",
							}}
						/>
					</Col>
				</Row>
				<h3 style={{ fontFamily: "'Cinzel', serif" }}>Add New Movie</h3>
				<Row className="mb-2">
					<Col>
						<Form.Control
							type="text"
							placeholder="Title"
                            className="cinema-input"
							value={newMovie.title}
							onChange={(e) =>
								setNewMovie({ ...newMovie, title: e.target.value })
							}
							style={{
								backgroundColor: "#4b2e1c",
								color: "#F5E6C8",
								border: "1px solid #D2B48C",
								fontFamily: "'Cinzel', serif",
							}}
						/>
					</Col>
					<Col>
						<Form.Control
							type="text"
							placeholder="Description"
                            className="cinema-input"
							value={newMovie.description}
							onChange={(e) =>
								setNewMovie({ ...newMovie, description: e.target.value })
							}
							style={{
								backgroundColor: "#4b2e1c",
								color: "#F5E6C8",
								border: "1px solid #D2B48C",
								fontFamily: "'Cinzel', serif",
							}}
						/>
					</Col>
				</Row>
				<Row className="mb-2">
					<Col>
						<Form.Control
							type="text"
							placeholder="Poster URL"
                            className="cinema-input"
							value={newMovie.posterURL}
							onChange={(e) =>
								setNewMovie({ ...newMovie, posterURL: e.target.value })
							}
							style={{
								backgroundColor: "#4b2e1c",
								color: "#F5E6C8",
								border: "1px solid #D2B48C",
								fontFamily: "'Cinzel', serif",
							}}
						/>
					</Col>
					<Col>
						<Form.Control
							type="number"
							min="0"
							max="5"
							placeholder="Rating"
                            className="cinema-input"
							value={newMovie.rating}
							onChange={(e) =>
								setNewMovie({ ...newMovie, rating: Number(e.target.value) })
							}
							style={{
								backgroundColor: "#4b2e1c",
								color: "#F5E6C8",
								border: "1px solid #D2B48C",
								fontFamily: "'Cinzel', serif",
							}}
						/>
					</Col>
				</Row>
				<Button
					variant="success"
					onClick={() => {
						addMovie(newMovie);
						setNewMovie({
							title: "",
							description: "",
							posterURL: "",
							rating: 0,
						});
					}}
					style={{
						fontFamily: "'Cinzel', serif",
						fontWeight: "700",
					}}>
					Add Movie
				</Button>
			</Form>
		</div>
	);
};

export default Filter;

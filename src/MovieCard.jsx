import React, { useState } from "react";
import { Card, Button, Modal } from "react-bootstrap";

const MovieCard = ({ movie }) => {
	const [show, setShow] = useState(false);

	const handleClose = () => setShow(false);
	const handleShow = () => setShow(true);

	return (
		<>
			{/* Movie Card */}
			<Card
				className="h-100 d-flex flex-column"
				style={{
					backgroundColor: "rgba(60, 40, 20, 0.85)",
					color: "#F5E6C8",
					border: "1px solid #D2B48C",
					cursor: "pointer", // indicates clickable
				}}
				onClick={handleShow} // click opens modal
			>
				<Card.Img
					variant="top"
					src={movie.posterURL}
					alt={movie.title}
					style={{ height: "500px", objectFit: "fit" }}
				/>
				<Card.Body className="d-flex flex-column">
					<Card.Title style={{ fontFamily: "'Cinzel', serif" }}>
						{movie.title}
					</Card.Title>
					<Card.Text
						className="flex-grow-1 overflow-hidden"
						style={{ fontFamily: "'Cinzel', serif" }}>
						{movie.description}
					</Card.Text>
					<Button
						variant="warning"
						size="sm"
						className="align-self-start"
						disabled
						style={{ fontWeight: "700" }}>
						⭐ {movie.rating}
					</Button>
				</Card.Body>
			</Card>

			{/* Modal for full poster */}
			<Modal show={show} onHide={handleClose} centered>
				<Modal.Header
					closeButton
					style={{ backgroundColor: "#4b2e1c", color: "#F5E6C8" }}>
					<Modal.Title>{movie.title}</Modal.Title>
				</Modal.Header>
				<Modal.Body
					style={{
						backgroundColor: "#4b2e1c",
						textAlign: "center",
						padding: "1rem",
					}}>
					<img
						src={movie.posterURL}
						alt={movie.title}
						style={{ width: "100%", height: "auto", borderRadius: "8px" }}
					/>
					<p
						style={{
							marginTop: "1rem",
							color: "#F5E6C8",
							fontFamily: "'Cinzel', serif",
						}}>
						{movie.description}
					</p>
					<p style={{ color: "#FFD700", fontWeight: "700" }}>
						⭐ {movie.rating}
					</p>
				</Modal.Body>
			</Modal>
		</>
	);
};

export default MovieCard;

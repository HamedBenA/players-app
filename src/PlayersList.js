// src/PlayersList.js
import React from "react";
import players from "./players";
import Player from "./Player";
import { Container, Row, Col } from "react-bootstrap";

const PlayersList = () => {
  return (
    <Container>
      <h1 className="text-center my-4">Liste des Joueurs</h1>
      <Row className="justify-content-center">
        {players.map((player, index) => (
          <Col key={index} md={3}>
            {/* 🔥 Opérateur de propagation des props */}
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;

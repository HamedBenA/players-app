// src/Player.js
import React from "react";
import { Card } from "react-bootstrap";
import PropTypes from "prop-types";
import { Shield, User, Globe2, Hash, Calendar } from "lucide-react";

const Player = ({ name, team, nationality, number, age, image, position }) => {
  // 🎨 Couleurs selon le poste
  const positionColors = {
    Attaquant: "#ff4d4d",
    Milieu: "#ffd633",
    Défenseur: "#33cc33",
    Gardien: "#3399ff"
  };

  const cardStyle = {
    width: "100%",
    margin: "15px auto",
    border: `2px solid ${positionColors[position] || "#ccc"}`,
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer"
  };

  const handleHover = (e, isEnter) => {
    e.currentTarget.style.transform = isEnter ? "scale(1.05)" : "scale(1)";
    e.currentTarget.style.boxShadow = isEnter
      ? "0 10px 25px rgba(0,0,0,0.25)"
      : "0 6px 15px rgba(0,0,0,0.1)";
  };

  return (
    <Card
      style={cardStyle}
      onMouseEnter={(e) => handleHover(e, true)}
      onMouseLeave={(e) => handleHover(e, false)}
    >
      <div
        style={{
          backgroundColor: positionColors[position] || "#eee",
          height: "8px"
        }}
      ></div>

      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={{ height: "420px", objectFit: "cover" }}
      />

      <Card.Body style={{ backgroundColor: "#fff" }}>
        <Card.Title
          style={{
            textAlign: "center",
            fontWeight: "bold",
            color: "#b80000",
            fontSize: "1.2rem"
          }}
        >
          {name}
        </Card.Title>

        <Card.Subtitle
          className="text-muted mb-3 text-center"
          style={{ fontStyle: "italic" }}
        >
          {position}
        </Card.Subtitle>

        <Card.Text style={{ fontSize: "0.95rem", lineHeight: "1.5" }}>
          <User size={16} style={{ marginRight: "6px" }} /> <strong>Équipe :</strong> {team} <br />
          <Globe2 size={16} style={{ marginRight: "6px" }} /> <strong>Nationalité :</strong> {nationality} <br />
          <Hash size={16} style={{ marginRight: "6px" }} /> <strong>Numéro :</strong> {number} <br />
          <Calendar size={16} style={{ marginRight: "6px" }} /> <strong>Âge :</strong> {age}
        </Card.Text>

        <div
          style={{
            marginTop: "10px",
            textAlign: "center",
            fontWeight: "bold",
            color: positionColors[position] || "#333"
          }}
        >
          <Shield size={18} style={{ marginRight: "5px" }} />
          Espérance de Tunis
        </div>
      </Card.Body>
    </Card>
  );
};

// ✅ PropTypes
Player.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  number: PropTypes.number,
  age: PropTypes.number,
  position: PropTypes.string,
  image: PropTypes.string
};

// ✅ Valeurs par défaut
Player.defaultProps = {
  name: "Inconnu",
  team: "Sans équipe",
  nationality: "N/A",
  number: 0,
  age: 0,
  position: "Non défini",
  image: "https://via.placeholder.com/300x250?text=Joueur"
};

export default Player;

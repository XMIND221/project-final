import React from "react";
import { Card, Container } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "Jean"; // Mets ici ton prénom ou laisse vide: ""

function App() {
  return (
    <Container className="mt-5">
      <Card style={{ width: "22rem", margin: "0 auto", padding: "1rem", borderRadius: "15px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h3>Bonjour{firstName ? ` ${firstName}` : " !"}</h3>
        {firstName && (
          <img
            src="https://via.placeholder.com/150?text=Bienvenue"
            alt="welcome"
            style={{ marginTop: "10px", borderRadius: "10px" }}
          />
        )}
      </div>
    </Container>
  );
}

export default App;

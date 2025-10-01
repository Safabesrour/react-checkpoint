import React from 'react';
import { Navbar, Container, Card, Row, Col } from 'react-bootstrap';

function App() {
  return (
    <div className="App">

      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand href="#home">Safa Agency</Navbar.Brand>
        </Container>
      </Navbar>

      {/* Heading */}
      <Container>
        <h1 className="text-center mb-5">Welcome to My Agency</h1>

        {/* Responsive Cards */}
        <Row className="g-4">
          <Col xs={12} md={4}>
            <Card>
            <Card.Img variant="top" src="../istanbul.jpg" alt="Istanbul" />

              <Card.Body>
                <Card.Title>Istanbul Package</Card.Title>
                <Card.Text>Travel to Istanbul</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={4}>
            <Card>
            <Card.Img variant="top" src="../bali.jpg" alt="Bali and Malaysia" />
              <Card.Body>
                <Card.Title>Bali & Malaysia Package</Card.Title>
                <Card.Text>Travel to Bali and Malaysie</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={4}>
            <Card>
            <Card.Img variant="top" src="../Omra.jpeg" alt="Omra" />
              <Card.Body>
                <Card.Title>Omra Package</Card.Title>
                <Card.Text>Travel to Saoudie Arabie</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;

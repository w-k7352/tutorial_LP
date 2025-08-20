import React from 'react';
import { Navbar, Container, Button } from 'react-bootstrap';

const Header = () => {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand href="#home" className="fw-bold">みどり整体院</Navbar.Brand>
        <Button variant="primary">今すぐ予約</Button>
      </Container>
    </Navbar>
  );
};

export default Header;

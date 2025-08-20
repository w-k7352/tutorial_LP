import React from 'react';
import { Container, Button } from 'react-bootstrap';

const Hero = () => {
  const heroStyle = {
    backgroundImage: `url(https://placehold.co/1200x600/a2e6b8/ffffff?text=Serene+Clinic+Image)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: '#fff',
    textAlign: 'center',
    padding: '100px 0',
  };

  const textShadow = {
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.6)'
  }

  return (
    <div style={heroStyle}>
      <Container>
        <h1 className="display-3 fw-bold" style={textShadow}>その痛み、あきらめないでください。</h1>
        <p className="lead my-4" style={textShadow}>
          国家資格を持つ専門家が、あなたの体の不調に根本から向き合います。
        </p>
        <Button variant="primary" size="lg">初回限定キャンペーンを確認</Button>
      </Container>
    </div>
  );
};

export default Hero;

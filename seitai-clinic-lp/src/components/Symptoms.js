import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Symptoms = () => {
  const symptoms = [
    { icon: 'bi-person-arms-up', text: '肩こり' },
    { icon: 'bi-person-standing', text: '腰痛' },
    { icon: 'bi-bandaid', text: '頭痛' },
    { icon: 'bi-person-exclamation', text: '坐骨神経痛' },
    { icon: 'bi-person-walking', text: '膝の痛み' },
    { icon: 'bi-wind', text: '自律神経の乱れ' },
  ];

  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">このようなお悩みはありませんか？</h2>
        <Row className="text-center">
          {symptoms.map((symptom, index) => (
            <Col key={index} md={4} className="mb-4">
              <i className={`bi ${symptom.icon} fs-1 text-primary`}></i>
              <h4 className="mt-3">{symptom.text}</h4>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Symptoms;

import React from 'react';
import { Container, Card, ListGroup, Button } from 'react-bootstrap';

const Pricing = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">料金プラン</h2>
        <Card className="mx-auto shadow-sm" style={{ maxWidth: '600px' }}>
          <Card.Header as="h5" className="text-center">基本施術</Card.Header>
          <ListGroup variant="flush">
            <ListGroup.Item className="d-flex justify-content-between align-items-center">
              初回（カウンセリング＋施術 約60分）
              <span>8,000円</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between align-items-center">
              2回目以降（約40分）
              <span>6,000円</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between align-items-center">
              【初回限定】Web予約特別価格
              <span className="fw-bold text-danger">4,980円</span>
            </ListGroup.Item>
          </ListGroup>
          <Card.Body className="text-center">
            <Button variant="primary" size="lg">今すぐWeb予約する</Button>
          </Card.Body>
        </Card>
      </Container>
    </section>
  );
};

export default Pricing;

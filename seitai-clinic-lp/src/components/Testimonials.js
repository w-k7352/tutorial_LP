import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'T.S様 (30代・女性)',
      text: '長年の肩こりと頭痛に悩んでいましたが、ここに通い始めてから本当に楽になりました。もっと早く来ればよかったです！'
    },
    {
      name: 'K.Y様 (50代・男性)',
      text: 'ぎっくり腰でお世話になりました。丁寧な説明と施術で、安心して任せられました。今では定期的にメンテナンスで通っています。'
    },
    {
      name: 'A.I様 (40代・女性)',
      text: '産後の骨盤矯正で利用しました。プライベートな空間で、子ども連れでも安心して通えたのがありがたかったです。'
    }
  ];

  return (
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-5">お客様の声</h2>
        <Row>
          {testimonials.map((testimonial, index) => (
            <Col key={index} md={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>{testimonial.name}</Card.Title>
                  <Card.Text>「{testimonial.text}」</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;

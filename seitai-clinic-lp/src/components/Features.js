import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Features = () => {
  const features = [
    {
      img: 'https://placehold.co/600x400/a2e6b8/ffffff?text=Qualified+Practitioner',
      title: '国家資格者による質の高い施術',
      text: '経験豊富な国家資格保有者が、解剖学・生理学に基づいた的確なアプローチで施術します。安心してお体をお任せください。'
    },
    {
      img: 'https://placehold.co/600x400/a2e6b8/ffffff?text=Private+Space',
      title: '完全予約制のプライベート空間',
      text: '他のお客様と顔を合わせることなく、リラックスして施術を受けられるプライベート空間をご用意しております。'
    },
    {
      img: 'https://placehold.co/600x400/a2e6b8/ffffff?text=Root+Cause+Analysis',
      title: '痛みの根本原因を徹底分析',
      text: '丁寧なカウンセリングと検査で、一時的な緩和ではなく、痛みの根本原因にアプローチし、再発しない体づくりを目指します。'
    }
  ];

  return (
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-5">みどり整体院が選ばれる理由</h2>
        {features.map((feature, index) => (
          <Row key={index} className={`align-items-center mb-5 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
            <Col md={6}>
              <img src={feature.img} alt={feature.title} className="img-fluid rounded shadow" />
            </Col>
            <Col md={6} className="mt-4 mt-md-0">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </Col>
          </Row>
        ))}
      </Container>
    </section>
  );
};

export default Features;

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Flow = () => {
  const steps = [
    { icon: 'bi-clipboard2-check', title: '受付・カウンセリングシート記入', description: '現在のお悩みや体の状態について、詳しくご記入いただきます。' },
    { icon: 'bi-person-lines-fill', title: 'カウンセリング・検査', description: 'シートを元に丁寧にお話を伺い、お体の状態をチェックします。' },
    { icon: 'bi-heart-pulse', title: '施術', description: 'お一人お一人の状態に合わせた、最適な施術を行います。' },
    { icon: 'bi-lightbulb', title: 'アフターケア・アドバイス', description: '施術後の状態を説明し、日常生活での注意点などをアドバイスします。' },
    { icon: 'bi-calendar2-check', title: 'お会計・次回予約', description: '最後にお会計を済ませ、必要に応じて次回のご予約を承ります。' },
  ];

  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">施術の流れ</h2>
        <Row>
          {steps.map((step, index) => (
            <Col key={index} md={12} className="d-flex align-items-center mb-4">
              <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                <i className={`bi ${step.icon} fs-4`}></i>
              </div>
              <div>
                <h5 className="mb-1">{`STEP ${index + 1}: ${step.title}`}</h5>
                <p className="mb-0 text-muted">{step.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Flow;

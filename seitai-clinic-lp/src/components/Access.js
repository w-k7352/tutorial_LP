import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Access = () => {
  return (
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-5">アクセス</h2>
        <Row>
          <Col md={6} className="mb-4 mb-md-0">
            {/* This is a placeholder map. Replace with your actual Google Maps embed code. */}
            <div className="ratio ratio-16x9">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.82803933115!2d139.7645491749698!3d35.68123612994905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188bfbd89f700b%3A0x277c49ba34ed38!2z5p2x5Lqs6aeF!5e0!3m2!1sja!2sjp!4v1692510901123!5m2!1sja!2sjp" 
                title="Clinic Location"
                allowFullScreen=""
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded shadow-sm"
              ></iframe>
            </div>
          </Col>
          <Col md={6}>
            <h4>みどり整体院</h4>
            <p><i className="bi bi-geo-alt-fill me-2"></i>〒100-0005 東京都千代田区丸の内１丁目</p>
            <p><i className="bi bi-train-front-fill me-2"></i>JR「東京駅」丸の内北口より徒歩1分</p>
            <p><i className="bi bi-telephone-fill me-2"></i>03-1234-5678</p>
            <hr />
            <h5>診療時間</h5>
            <p>平日: 10:00〜20:00<br/>土日祝: 9:00〜18:00</p>
            <p>定休日: 火曜日</p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Access;

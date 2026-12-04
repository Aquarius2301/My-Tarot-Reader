import { Col, Row } from "antd";
import { HomeHero, LiveFeedCard, StreakCard } from "./components";

export default function HomePage() {
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} lg={12}>
        <HomeHero />
      </Col>
      <Col xs={24} lg={12}>
        <StreakCard />
      </Col>
      <Col xs={24}>
        <LiveFeedCard />
      </Col>
    </Row>
  );
}

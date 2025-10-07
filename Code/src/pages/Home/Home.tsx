import { useNavigate } from 'react-router-dom';
import { Card, Col, Row, Space, Steps, Typography, Button } from 'antd';
import { PlayCircleOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Space direction="vertical" size="large" className="home-page">
      <Card>
        <Space direction="vertical" size="large">
          <Title level={2}>欢迎来到 MyGift 职业性格测试</Title>
          <Paragraph>
            通过系统化的问卷分析，我们将帮助你快速定位核心优势与适配职业方向，生成专属的职业发展建议。
          </Paragraph>
          <Button
            type="primary"
            size="large"
            icon={<PlayCircleOutlined />}
            onClick={() => navigate('/test')}
          >
            开始测试
          </Button>
        </Space>
      </Card>

      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <Card title="测试流程">
            <Steps
              direction="vertical"
              size="small"
              items={[
                { title: '填写问卷', description: '大约 10 分钟完成 15-20 道题目' },
                { title: '智能计算', description: '根据回答自动匹配能力画像与职业组合' },
                { title: '生成报告', description: '获取发展建议与推荐职业列表' },
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="适合人群">
            <Space direction="vertical" size="small">
              <Text>• 希望探索职业方向的求职者与职场新人</Text>
              <Text>• 寻找岗位匹配度参考的 HR 与团队管理者</Text>
              <Text>• 规划职业晋升路径的职场发展伙伴</Text>
            </Space>
          </Card>
        </Col>
      </Row>
    </Space>
  );
};

export default HomePage;

import { Spin, Typography } from 'antd';

type LoadingStateProps = {
  text?: string;
};

const LoadingState: React.FC<LoadingStateProps> = ({ text = '正在加载数据，请稍候...' }) => (
  <div className="state state--loading">
    <Spin size="large" />
    <Typography.Paragraph>{text}</Typography.Paragraph>
  </div>
);

export default LoadingState;

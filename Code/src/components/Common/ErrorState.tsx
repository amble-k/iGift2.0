import { Alert, Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';

type ErrorStateProps = {
  message: string;
  onRetry?: () => void;
};

const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => (
  <div className="state state--error">
    <Alert message={message} type="error" showIcon />
    {onRetry ? (
      <Button icon={<ReloadOutlined />} onClick={onRetry} type="primary">
        重新加载
      </Button>
    ) : null}
  </div>
);

export default ErrorState;

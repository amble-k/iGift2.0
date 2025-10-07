import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout, Typography } from 'antd';
import HomePage from './pages/Home/Home';
import TestPage from './pages/Test/Test';
import ResultPage from './pages/Result/Result';
import { AssessmentProvider } from './context/AssessmentContext';
import './App.css';

const { Header, Content, Footer } = Layout;

const App: React.FC = () => (
  <AssessmentProvider>
    <BrowserRouter>
      <Layout className="app-layout">
        <Header className="app-header">
          <Typography.Title level={3} className="app-title">
            MyGift 职业性格测试
          </Typography.Title>
        </Header>
        <Content className="app-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/test" element={<TestPage />} />
            <Route path="/result" element={<ResultPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Content>
        <Footer className="app-footer">
          © {new Date().getFullYear()} MyGift. All rights reserved.
        </Footer>
      </Layout>
    </BrowserRouter>
  </AssessmentProvider>
);

export default App;

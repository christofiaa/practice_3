import { Button, Typography, Layout, Space } from 'antd';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightOutlined } from '@ant-design/icons';

const { Content } = Layout;

export default function Main() {
  const navigate = useNavigate();

  return (
    <Layout style={{ height: '100vh', justifyContent: 'center', alignItems: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
      >
        <Content style={{ textAlign: 'center' }}>
          <Typography.Title>Панель аналитики v1.0</Typography.Title>
          <Typography.Paragraph>Добро пожаловать в систему управления данными.</Typography.Paragraph>
          <Button 
            type="primary" 
            size="large" 
            icon={<ArrowRightOutlined />}
            onClick={() => navigate('/titlePage')}
          >
            Войти в систему
          </Button>
        </Content>
      </motion.div>
    </Layout>
  );
}
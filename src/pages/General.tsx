import { Layout, Row, Col, Card, Statistic, Typography, Button } from 'antd';
import { motion } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

export default function General() {
  const { data } = useStore();
  const navigate = useNavigate();

  const barOption = {
    title: { text: 'Продажи по категориям' },
    tooltip: {},
    xAxis: { data: data.categories.map(c => c.name) },
    yAxis: {},
    series: [{ type: 'bar', data: data.categories.map(c => c.sales), color: '#1890ff' }]
  };

  return (
    <Layout style={{ padding: '24px' }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <Typography.Title level={2}>Общая аналитика</Typography.Title>
        <Row gutter={[16, 16]}>
          {data.categories.map(cat => (
            <Col span={8} key={cat.id}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Card 
                  title={cat.name} 
                  extra={<Button onClick={() => navigate(`/${cat.id}`)}>Детали</Button>}
                >
                  <Statistic title="На складе" value={cat.stock} />
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
        <Card style={{ marginTop: 24 }}>
          <ReactECharts option={barOption} />
        </Card>
      </motion.div>
    </Layout>
  );
}
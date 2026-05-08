import { useParams, useNavigate } from 'react-router-dom';
import { Layout, Card, Button, Typography, Descriptions } from 'antd';
import { motion } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import { useStore } from '../store/useStore';

export default function Detail() {
  const { titlePage } = useParams();
  const navigate = useNavigate();
  const category = useStore((state) => state.getCategoryById(titlePage || ''));

  if (!category) return <Typography.Text>Данные не найдены</Typography.Text>;

  const lineOption = {
    title: { text: 'Динамика тренда' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['Неделя 1', 'Неделя 2', 'Неделя 3', 'Неделя 4'] },
    yAxis: { type: 'value' },
    series: [{ data: category.trend, type: 'line', smooth: true, areaStyle: {} }]
  };

  return (
    <Layout style={{ padding: '24px' }}>
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -300, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
      >
        <Button onClick={() => navigate('/titlePage')} style={{ marginBottom: 16 }}>Назад</Button>
        <Card>
          <Typography.Title level={2}>{category.name}</Typography.Title>
          <Descriptions bordered column={1}>
            <Descriptions.Item label="ID сущности">{category.id}</Descriptions.Item>
            <Descriptions.Item label="Продажи за месяц">{category.sales} шт.</Descriptions.Item>
          </Descriptions>
          <div style={{ marginTop: 24 }}>
            <ReactECharts option={lineOption} />
          </div>
        </Card>
      </motion.div>
    </Layout>
  );
}
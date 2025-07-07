import { Skeleton, Row, Col } from 'antd';

const AlojamientoSkeletonCard = () => {
  return (
    <div style={{ padding: 16, border: '1px solid #f0f0f0', borderRadius: 8, marginBottom: 16 }}>
      <Row gutter={16}>
        <Col xs={24} sm={8} md={6}>
          <Skeleton.Image style={{ width: '100%', height: 150 }} active />
        </Col>
        <Col xs={24} sm={16} md={18}>
          <Skeleton active paragraph={{ rows: 3 }} title={{ width: '60%' }} />
        </Col>
      </Row>
    </div>
  );
};

const ListaSkeletons = ({ count = 4 }) => {
  return (
    <div style={{ padding: '0 16px' }}>
      {[...Array(count)].map((_, i) => (
        <AlojamientoSkeletonCard key={i} />
      ))}
    </div>
  );
};

export default ListaSkeletons;

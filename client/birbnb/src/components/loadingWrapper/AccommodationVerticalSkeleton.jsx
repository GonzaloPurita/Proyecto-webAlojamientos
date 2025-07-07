import { Skeleton } from 'antd';

const AlojamientoVerticalSkeleton = () => {
  return (
    <div
      style={{
        width: 220,
        border: '1px solid #f0f0f0',
        borderRadius: 8,
        marginBottom: 16,
        overflow: 'hidden',
        background: '#fff'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 12 }}>
        <Skeleton.Image style={{ width: 180, height: 160 }} active />
      </div>
      <div style={{ padding: 12 }}>
        <Skeleton
          active
          title={{ width: '60%' }}
          paragraph={{ rows: 4 }}
        />
      </div>
    </div>
  );
};

const ListVerticalSkeleton = ({ cant = 4 }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '40px',
        padding: '10px',
        justifyContent: 'center',
      }}
    >
      {[...Array(cant)].map((_, i) => (
        <AlojamientoVerticalSkeleton key={i} />
      ))}
    </div>
  );
};

export default ListVerticalSkeleton;

import { Skeleton } from "antd";

const SideSearchSkeleton = () => {
  return (
    <>
      <Skeleton active paragraph={{ rows: 1 }} />
      <Skeleton.Input
        style={{ width: "100%", height: 24, marginBottom: 16 }}
        active
      />

      <Skeleton active title={false} paragraph={{ rows: 2 }} />
      <Skeleton.Button active block style={{ height: 20, marginBottom: 10 }} />
      <Skeleton.Button active block style={{ height: 20, marginBottom: 10 }} />
      <Skeleton.Button active block style={{ height: 20, marginBottom: 10 }} />

      <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
        <Skeleton.Image
          style={{
            width: 250,
            height: 250,
            borderRadius: "12px",
          }}
          active
        />
      </div>
    </>
  );
};

export default SideSearchSkeleton;
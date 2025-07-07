import { Spin } from 'antd';
import './LoadingWrapper.css';

const LoadingWrapper = ({ mensaje }) => {
    return (
      <div style={{ textAlign: 'center', padding: '30px 0' }}>
        <Spin size="large" />
        <div className='loading-wrapper-msg'>
            {mensaje}
        </div>
      </div>
    );
};
export default LoadingWrapper;

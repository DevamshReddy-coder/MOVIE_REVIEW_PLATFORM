import './Skeleton.css';

const Skeleton = ({ width, height, radius = '8px' }) => {
    return (
        <div
            className="skeleton-box"
            style={{
                width: width || '100%',
                height: height || '20px',
                borderRadius: radius
            }}
        ></div>
    );
};

export const MovieSkeleton = () => (
    <div className="movie-skeleton">
        <Skeleton height="400px" radius="12px" />
        <div style={{ marginTop: '1rem' }}>
            <Skeleton width="80%" height="24px" />
            <div style={{ marginTop: '0.5rem' }}>
                <Skeleton width="60%" height="16px" />
            </div>
        </div>
    </div>
);

export default Skeleton;

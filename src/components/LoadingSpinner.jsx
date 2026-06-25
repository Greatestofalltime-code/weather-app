function LoadingSpinner({ city }) {
    return (
        <div className="loading-container">
            <div className="spinner"></div>
            <p>Getting weather for {city}...</p>
        </div>
    );
}


export default LoadingSpinner;
function Error({ message = "Something went wrong", onRetry }) {
    return (
        <div style={{
            padding: "20px",
            textAlign: "center",
            color: "red"
        }}>
            <h3>⚠️ {message}</h3>

            {onRetry && (
                <button onClick={onRetry} style={{
                    marginTop: "10px",
                    padding: "8px 12px",
                    cursor: "pointer"
                }}>
                    Retry
                </button>
            )}
        </div>
    );
}

export default Error;
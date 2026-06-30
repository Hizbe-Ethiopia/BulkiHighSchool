function Loading({ message = "Loading..." }) {
    return (
        <div style={{
            padding: "20px",
            textAlign: "center"
        }}>
            <div style={{
                width: "30px",
                height: "30px",
                border: "3px solid #ccc",
                borderTop: "3px solid #333",
                borderRadius: "50%",
                margin: "0 auto",
                animation: "spin 1s linear infinite"
            }} />

            <p style={{ marginTop: "10px" }}>{message}</p>

            <style>
                {`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                `}
            </style>
        </div>
    );
}

export default Loading;
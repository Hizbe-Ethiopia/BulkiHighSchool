function ConfirmDialog({
    open,
    title = "Confirm Action",
    message = "Are you sure?",
    onConfirm,
    onCancel
}) {
    if (!open) return null;

    return (
        <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
        }}>
            <div style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "8px",
                width: "300px"
            }}>
                <h3>{title}</h3>
                <p>{message}</p>

                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <button onClick={onCancel}>
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        style={{ color: "red" }}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmDialog;
function Modal({ open, onClose, children }) {
    if (!open) return null;

    return (
        <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}>
            <div style={{
                background: "white",
                padding: "20px",
                borderRadius: "8px",
                minWidth: "400px"
            }}>
                <button onClick={onClose} style={{ float: "right" }}>
                    X
                </button>

                {children}
            </div>
        </div>
    );
}

export default Modal;
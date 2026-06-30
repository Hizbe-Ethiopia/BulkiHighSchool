function ActionButtons({
    onView,
    onEdit,
    onDelete
}) {
    return (
        <div style={{
            display: "flex",
            gap: "8px",
            justifyContent: "center"
        }}>

            <button
                onClick={onView}
                disabled={!onView}
                title="View"
            >
                👁
            </button>

            <button
                onClick={onEdit}
                disabled={!onEdit}
                title="Edit"
            >
                ✏️
            </button>

            <button
                onClick={() => {
                    if (window.confirm("Delete this record?")) {
                        onDelete();
                    }
                }}
            >
                🗑
            </button>

        </div>
    );
}

export default ActionButtons;
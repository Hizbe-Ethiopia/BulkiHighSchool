import { useState } from "react";

function DataTable({
    columns = [],
    data = [],
    onRowClick
}) {
    const [sortKey, setSortKey] = useState(null);
    const [sortOrder, setSortOrder] = useState("asc");
    const [page, setPage] = useState(1);

    const pageSize = 5;

    // 1. SORT FIRST
    let processedData = [...data];

    if (sortKey) {
        processedData.sort((a, b) => {
            const valA = a[sortKey];
            const valB = b[sortKey];

            if (valA < valB) return sortOrder === "asc" ? -1 : 1;
            if (valA > valB) return sortOrder === "asc" ? 1 : -1;
            return 0;
        });
    }

    // 2. PAGINATION AFTER SORT
    const totalPages = Math.ceil(processedData.length / pageSize);

    const paginatedData = processedData.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

    return (
        <>
            {/* TABLE */}
            <table width="100%" cellPadding="10" border="1">

                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                onClick={() => {
                                    const isAsc =
                                        sortKey === col.key &&
                                        sortOrder === "asc";

                                    setSortKey(col.key);
                                    setSortOrder(isAsc ? "desc" : "asc");
                                }}
                                style={{ cursor: "pointer" }}
                            >
                                {col.label}
                                {sortKey === col.key
                                    ? sortOrder === "asc" ? " ▲" : " ▼"
                                    : ""}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {paginatedData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} style={{ textAlign: "center" }}>
                                No data available
                            </td>
                        </tr>
                    ) : (
                        paginatedData.map((row, index) => (
                            <tr key={row.id || index}>
                                {columns.map((col) => (
                                    <td key={col.key}>
                                        {col.render
                                            ? col.render(row)
                                            : row[col.key]
                                        }
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>

            </table>

            {/* PAGINATION (OUTSIDE TABLE) */}
            <div style={{ marginTop: "10px" }}>

                <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                >
                    Prev
                </button>

                <span style={{ margin: "0 10px" }}>
                    Page {page} of {totalPages}
                </span>

                <button
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>

            </div>
        </>
    );
}

export default DataTable;
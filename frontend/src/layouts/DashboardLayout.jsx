import { Link, Outlet, useLocation } from "react-router-dom";

function DashboardLayout() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const linkStyle = (path) => ({
        display: "block",
        padding: "10px",
        marginBottom: "5px",
        color: "white",
        textDecoration: "none",
        background: isActive(path) ? "#374151" : "transparent",
        borderRadius: "6px"
    });

    return (
        <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial" }}>

            {/* SIDEBAR */}
            <aside style={{ width: "240px", background: "#1f2937", color: "white", padding: "20px" }}>
                <h2 style={{ marginBottom: "20px" }}>🏫 Home</h2>

                <nav>
                    <Link to="/" style={linkStyle("/")}>Dashboard</Link>
                    <Link to="/students" style={linkStyle("/students")}>Students</Link>
                    <Link to="/teachers" style={linkStyle("/teachers")}>Teachers</Link>
                    <Link to="/subjects" style={linkStyle("/subjects")}>Subjects</Link>
                </nav>
            </aside>

            {/* MAIN AREA */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>

                {/* HEADER */}
                <header style={{
                    height: "60px",
                    background: "#ffffff",
                    borderBottom: "1px solid #e5e7eb",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 20px",
                    fontWeight: "bold"
                }}>
                    School Management System - Bulki
                </header>

                {/* PAGE CONTENT */}
                <main style={{ padding: "20px", background: "#f9fafb", flex: 1 }}>
                    <Outlet />
                </main>

            </div>
        </div>
    );
}

export default DashboardLayout;
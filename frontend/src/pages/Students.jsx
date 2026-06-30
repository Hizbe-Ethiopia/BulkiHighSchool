import { useState } from "react";

import Modal from "@/components/common/Modal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import Loading from "@/components/common/Loading";
import Error from "@/components/common/Error";

import StudentTable from "@/features/students/components/StudentTable";
import StudentForm from "@/features/students/components/StudentForm";

import { useStudents } from "@/features/students/hooks/useStudents";

import { studentApi } from "@/api/student.api";

function Students() {
    const {
        filteredStudents,
        loading,
        error,
        search,
        setSearch,
        loadStudents
    } = useStudents();

    // Student Form Modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [formMode, setFormMode] = useState("create");

    // Delete Confirmation Modal
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [viewStudent, setViewStudent] = useState(null);

    // -----------------------------
    // Create Student
    // -----------------------------
    const openCreateModal = () => {
        setSelectedStudent(null);
        setFormMode("create");
        setIsModalOpen(true);
    };

    // -----------------------------
    // Edit Student
    // -----------------------------
    const handleEdit = (student) => {
        setSelectedStudent(student);
        setFormMode("edit");
        setIsModalOpen(true);
    };

    // -----------------------------
    // Open Delete Confirmation
    // -----------------------------
    const handleDeleteClick = (student) => {
        setDeleteTarget(student);
        setConfirmOpen(true);
    };
    // View Student
    const handleView = (student) => {
        setViewStudent(student);
    };

    // -----------------------------
    // Confirm Delete
    // -----------------------------
    const confirmDelete = async () => {
        try {
            await studentApi.remove(deleteTarget.student_id);

            await loadStudents();

            setConfirmOpen(false);
            setDeleteTarget(null);

        } catch (error) {
            console.log("Delete failed:", error);
        }
    };

    // -----------------------------
    // Cancel Delete
    // -----------------------------
    const cancelDelete = () => {
        setConfirmOpen(false);
        setDeleteTarget(null);
    };

    if (loading) {
        return <Loading message="Loading students..." />;
    }

    if (error) {
        return (
            <Error
                message={error}
                onRetry={loadStudents}
            />
        );
    }

    return (
        <div>

            <h2>🎓 Students Module</h2>

            <button onClick={openCreateModal}>
                ➕ Add Student
            </button>

            <br /><br />

            <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
            />

            <br /><br />

            <StudentTable
                students={filteredStudents}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
            />

            {/* Student Form */}
            <Modal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            >
                <StudentForm
                    key={selectedStudent?.student_id || "new"}
                    initialData={selectedStudent}
                    mode={formMode}
                    onSuccess={loadStudents}
                    onClose={() => setIsModalOpen(false)}
                />
            </Modal>
            <Modal
                open={!!viewStudent}
                onClose={() => setViewStudent(null)}
            >
                {viewStudent && (
                    <div>
                        <h2>Student Details</h2>

                        <p><b>Code:</b> {viewStudent.student_code}</p>
                        <p><b>Name:</b> {viewStudent.first_name} {viewStudent.father_name}</p>
                        <p><b>Gender:</b> {viewStudent.gender}</p>
                        <p><b>Status:</b> {viewStudent.status}</p>
                        <p><b>DOB:</b> {viewStudent.date_of_birth}</p>

                        <button onClick={() => setViewStudent(null)}>
                            Close
                        </button>
                    </div>
                )}
            </Modal>
            {/* Delete Confirmation */}
            <ConfirmDialog
                open={confirmOpen}
                title="Delete Student"
                message={`Are you sure you want to delete ${deleteTarget?.first_name || ""}?`}
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
            />

        </div>
    );
}

export default Students;
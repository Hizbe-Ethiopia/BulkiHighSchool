import { useEffect, useState } from "react";
import { studentApi } from "@/api/student.api";

export function useStudents() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");

    const loadStudents = async () => {
        try {
            setLoading(true);
            setError(null);

            const students = await studentApi.getAll();
            setStudents(students);
        } catch (err) {
            setError("Failed to load students");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const filteredStudents = students.filter((s) => {
        const fullName = `${s.first_name} ${s.father_name}`.toLowerCase();

        return (
            fullName.includes(search.toLowerCase()) ||
            s.student_code?.toLowerCase().includes(search.toLowerCase())
        );
    });

    return {
        students,
        filteredStudents,
        loading,
        error,
        search,
        setSearch,
        loadStudents
    };
}
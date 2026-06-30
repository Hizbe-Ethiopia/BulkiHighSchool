import { useState, useEffect } from "react";
import { studentApi } from "@/api/student.api";
import { toast } from "@/components/common/toast";
import { validateStudent } from "@/utils/validators/student.validator";
function StudentForm({ initialData, mode = "create", onSuccess, onClose }) {

    const emptyForm = {
        first_name: "",
        father_name: "",
        grandfather_name: "",
        gender: "",
        date_of_birth: ""
    };

    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    const formatDate = (dateString) => {
        if (!dateString) return "";
        return dateString.split("T")[0];
    };

    useEffect(() => {
        if (mode === "edit" && initialData) {
            setForm({
                ...initialData,
                date_of_birth: formatDate(initialData.date_of_birth)
            });
        }

        if (mode === "create") {
            setForm(emptyForm);
        }
    }, [initialData, mode]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateStudent(form);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) return;

        try {
            if (mode === "edit") {
                await studentApi.update(initialData.student_id, form);
            } else {
                await studentApi.create(form);
            }

            onSuccess();
            onClose();

        } catch (error) {
            console.log(error);
        }
    };
    return (
        <form onSubmit={handleSubmit}>

            <input
                name="first_name"
                value={form.first_name}
                onChange={handleChange}
                style={{
                    border: errors.first_name ? "1px solid red" : ""
                }}
            />
            {errors.first_name && (
                <small style={{ color: "red" }}>
                    {errors.first_name}
                </small>
            )}
            <input
                name="father_name"
                placeholder="Father Name"
                onChange={handleChange}
                value={form.father_name}
                style={{ border: errors.father_name ? "1px solid red" : "" }}
            />
            {errors.father_name && (
                <small style={{ color: "red" }}>
                    {errors.father_name}
                </small>
            )}


            <input
                name="grandfather_name"
                placeholder="Grandfather Name"
                onChange={handleChange}
                value={form.grandfather_name}
                style={{ border: errors.grandfather_name ? "1px solid red" : "" }}
            />
            {errors.grandfather_name && (
                <small style={{ color: "red" }}>
                    {errors.grandfather_name}
                </small>
            )}

            <select
                name="gender"
                onChange={handleChange}
                value={form.gender}
                style={{ border: errors.gender ? "1px solid red" : "" }}
            >
                <option value="">Gender</option>
                <option>Male</option>
                <option>Female</option>
            </select>
            {errors.gender && (
                <small style={{ color: "red" }}>
                    {errors.gender}
                </small>
            )}


            <input
                type="date"
                name="date_of_birth"
                onChange={handleChange}
                value={form.date_of_birth}
                style={{ border: errors.date_of_birth ? "1px solid red" : "" }}
            />
            {errors.date_of_birth && (
                <small style={{ color: "red" }}>
                    {errors.date_of_birth}
                </small>
            )}

            <button type="submit">
                Save Student
            </button>

        </form>
    );
     return null;
}

export default StudentForm;
import DataTable from "@/components/common/DataTable";
import ActionButtons from "@/components/common/ActionButtons";

function StudentTable({
    students,
    onView,
    onEdit,
    onDelete
}) {
    const columns = [
        {
            key: "student_code",
            label: "Code"
        },
        {
            key: "name",
            label: "Full Name",
            render: (student) =>
                `${student.first_name} ${student.father_name}`
        },
        {
            key: "gender",
            label: "Gender"
        },
        {
            key: "status",
            label: "Status"
        },
        {
            key: "actions",
            label: "Actions",
            render: (student) => (
                <ActionButtons
                    onView={() => onView?.(student)}
                    onEdit={() => onEdit?.(student)}
                    onDelete={() => onDelete?.(student)}
                />
            )
        }
    ];

    return (
        <DataTable
            columns={columns}
            data={students}
        />
    );
}

export default StudentTable;
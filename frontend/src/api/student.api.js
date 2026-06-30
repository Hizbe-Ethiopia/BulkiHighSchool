import { apiRequest } from "./client";

export const studentApi = {
    // Get all students
    getAll: async () => {
        const response = await apiRequest("/students");
        return response.data.students;
    },

    // Get one student
    getById: async (id) => {
        const response = await apiRequest(`/students/${id}`);
        return response.data;
    },

    // Create student
    create: async (student) => {
        const response = await apiRequest("/students", {
            method: "POST",
            body: JSON.stringify(student)
        });

        return response.data;
    },

    // Update student
    update: async (id, student) => {
        const response = await apiRequest(`/students/${id}`, {
            method: "PUT",
            body: JSON.stringify(student)
        });

        return response.data;
    },

    // Delete student
    remove: async (id) => {
        const response = await apiRequest(`/students/${id}`, {
            method: "DELETE"
        });

        return response.data;
    }
    
};
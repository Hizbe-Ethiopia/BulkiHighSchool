const BASE_URL = "http://localhost:3000/api";

export const studentApi = {
    create: async (data) => {
        const res = await fetch(`${BASE_URL}/students`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        return res.json();
    }
};
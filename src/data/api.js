const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const API = {
    users: `${API_BASE_URL}/users`,
    jobs: `${API_BASE_URL}/jobs`,
};
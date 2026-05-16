import axios from 'axios';

const API_URL = 'http://localhost:3000/api/auth';

export const login = async (email, password) => {
    try {
        const response = await axios.post(`${API_URL}/login`, { email, password });

        // El backend responde: { success: true, data: { usuario, token } }
        // El token y usuario viven dentro de response.data.data
        const payload = response.data.data;

        if (payload && payload.token) {
            localStorage.setItem('user', JSON.stringify(payload));
        }

        return payload;
    } catch (error) {
        throw error.response ? error.response.data : new Error("Error de conexión");
    }
};

export const logout = () => {
    localStorage.removeItem('user');
};

// ESTA ES LA FUNCIÓN QUE TE FALTA
export const haySession = () => {
    const user = localStorage.getItem('user');
    return user ? true : false;
};

export const getCurrentUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};
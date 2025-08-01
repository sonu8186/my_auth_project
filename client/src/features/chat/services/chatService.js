import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const fetchMessages = async () => {
    const res = await axios.get(`${API_URL}/messages`);
    return res.data;
};

export const postMessage = async (message) => {
    const res = await axios.post(`${API_URL}/messages`, { text: message });
    return res.data;
};
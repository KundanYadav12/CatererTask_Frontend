import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const fetchCaterers = async (params) => {
  try {
    const response = await api.get('/caterers', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching caterers:', error);
    throw error;
  }
};

export const fetchCatererById = async (id) => {
  try {
    const response = await api.get(`/caterers/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching caterer with id ${id}:`, error);
    throw error;
  }
};

export const createCaterer = async (catererData) => {
  try {
    const response = await api.post('/caterers', catererData);
    return response.data;
  } catch (error) {
    console.error('Error creating caterer:', error);
    throw error;
  }
};

export default api;

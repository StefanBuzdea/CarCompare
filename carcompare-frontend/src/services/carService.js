import axios from 'axios';

const BASE_URL = 'http://localhost:8081/api/cars';

// Functie pentru a obtine toate masinile
export const getAllCars = async () => {
    try {
        const response = await axios.get(BASE_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching cars:', error);
        throw error;
    }
};
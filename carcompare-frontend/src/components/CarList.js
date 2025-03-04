import React, { useState, useEffect } from 'react';
import { getAllCars } from '../services/carService';

const CarList = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const data = await getAllCars();
                console.log('Fetched cars:', data); // Debug: afișează datele primite in consola
                setCars(data);
            } catch (error) {
                console.error('Error fetching cars:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCars();
    }, []);

    if (loading) {
        return <p>Loading cars...</p>;
    }

    return (
        <div>
            <h1>Car List</h1>
            <ul>
                {cars.map((car) => (
                    <li key={car.id}>
                        <h3>{car.brand}</h3>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CarList;

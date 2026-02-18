import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import MapView from '../components/MapView';

const SearchLots = () => {
    const [lots, setLots] = useState([]);
    const [location, setLocation] = useState('');
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'

    useEffect(() => {
        fetchLots();
    }, []);

    const fetchLots = async (query = '') => {
        try {
            const { data } = await axios.get(`http://localhost:5000/api/lots?location=${query}`);
            setLots(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchLots(location);
    };

    return (
        <div className="p-10">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Find Parking</h1>

                {/* View Toggle Buttons */}
                <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setViewMode('list')}
                        className={`px-4 py-2 rounded-md font-bold transition ${viewMode === 'list'
                            ? 'bg-orange-600 text-white shadow-md'
                            : 'bg-transparent text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        📋 List View
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setViewMode('map')}
                        className={`px-4 py-2 rounded-md font-bold transition ${viewMode === 'map'
                            ? 'bg-orange-600 text-white shadow-md'
                            : 'bg-transparent text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        🗺️ Map View
                    </motion.button>
                </div>
            </div>
            <motion.form
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSearch}
                className="mb-8 flex gap-2"
            >
                <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Search by location..."
                    className="border p-3 rounded-lg w-full max-w-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                />
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="bg-orange-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-700 transition shadow-md"
                >
                    Search
                </motion.button>
            </motion.form>

            {/* Conditional Rendering: List or Map */}
            {viewMode === 'list' ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {lots.map((lot, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            key={lot._id}
                            className="border rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow bg-white"
                        >
                            {lot.image && <img src={lot.image} alt={lot.name} className="w-full h-48 object-cover" />}
                            <div className="p-4">
                                <h2 className="text-xl font-bold text-gray-800">{lot.name}</h2>
                                <p className="text-gray-600">{lot.location}</p>
                                <p className="text-orange-600 font-bold mt-2 text-lg">₹{lot.pricePerHour}/hr</p>
                                <p className="text-sm text-gray-500 mt-1">{lot.availableSpots} spots available</p>
                                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <Link to={`/lots/${lot._id}`} className="block text-center bg-orange-500 text-white mt-4 p-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-sm">
                                        View Details
                                    </Link>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <MapView lots={lots} />
                </motion.div>
            )}
        </div>
    );
};

export default SearchLots;

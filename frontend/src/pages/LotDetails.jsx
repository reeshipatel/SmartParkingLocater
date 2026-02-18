import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';

const LotDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [lot, setLot] = useState(null);
    const [date, setDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [duration, setDuration] = useState(1);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchLot = async () => {
            const { data } = await axios.get(`http://localhost:5000/api/lots/${id}`);
            setLot(data);
        };
        fetchLot();
    }, [id]);

    const handleBooking = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            const totalPrice = lot.pricePerHour * duration;
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            await axios.post('http://localhost:5000/api/bookings', {
                lotId: id,
                date,
                startTime,
                duration,
                totalPrice
            }, config);

            navigate('/my-bookings');
        } catch (error) {
            setError(error.response ? error.response.data.message : error.message);
        }
    };

    if (!lot) return <div className="p-10">Loading...</div>;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-10 max-w-4xl mx-auto"
        >
            <div className="flex flex-col md:flex-row gap-8">
                <motion.div
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="md:w-1/2"
                >
                    {lot.image ? (
                        <img src={lot.image} alt={lot.name} className="w-full rounded-2xl shadow-xl" />
                    ) : (
                        <div className="w-full h-64 bg-gray-300 rounded-2xl flex items-center justify-center">No Image</div>
                    )}
                </motion.div>
                <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="md:w-1/2"
                >
                    <h1 className="text-4xl font-bold mb-2 text-gray-800">{lot.name}</h1>
                    <p className="text-gray-600 mb-4">{lot.location} - {lot.address}</p>
                    <div className="bg-orange-50 p-6 rounded-xl mb-6 shadow-sm border border-orange-100">
                        <p className="text-3xl font-bold text-orange-700">₹{lot.pricePerHour}/hr</p>
                        <p className="text-gray-700">{lot.availableSpots} spots currently available</p>
                    </div>

                    <form onSubmit={handleBooking} className="border p-6 rounded-xl shadow-lg bg-white">
                        <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Book a Spot</h3>
                        {error && <p className="text-red-500 mb-2">{error}</p>}

                        <div className="mb-4">
                            <label className="block mb-1 font-bold text-gray-700 text-sm italic">Date</label>
                            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition" required />
                        </div>
                        <div className="flex gap-4 mb-4">
                            <div className="w-1/2">
                                <label className="block mb-1 font-semibold">Start Time</label>
                                <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} className="w-full border p-2 rounded" required />
                            </div>
                            <div className="w-1/2">
                                <label className="block mb-1 font-semibold">Duration (Hours)</label>
                                <input type="number" min="1" value={duration} onChange={e => setDuration(e.target.value)} className="w-full border p-2 rounded" required />
                            </div>
                        </div>

                        <div className="mb-6 flex justify-between items-center bg-gray-100 p-2 rounded">
                            <span>Total Price:</span>
                            <span className="font-bold text-xl">₹{lot.pricePerHour * duration}</span>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition shadow-lg"
                            disabled={lot.availableSpots === 0}
                        >
                            {lot.availableSpots > 0 ? 'Confirm Reservation' : 'Fully Occupied'}
                        </motion.button>
                    </form>
                </motion.div>
            </div>

            <div className="mt-8">
                <h3 className="text-2xl font-bold mb-4">Features</h3>
                <ul className="flex gap-4">
                    {lot.features.map((feature, index) => (
                        <li key={index} className="bg-gray-200 px-4 py-2 rounded-full text-sm">{feature}</li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
};

export default LotDetails;

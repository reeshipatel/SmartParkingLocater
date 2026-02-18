import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';

const UserDashboard = () => {
    const [bookings, setBookings] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user) {
            fetchBookings();
        }
    }, [user]);

    const fetchBookings = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/bookings/my', config);
            setBookings(data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-10 max-w-5xl mx-auto"
        >
            <motion.h1
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="text-3xl font-bold mb-6 text-gray-800"
            >
                My Bookings
            </motion.h1>
            {bookings.length === 0 ? (
                <p>No bookings found.</p>
            ) : (
                <div className="space-y-4">
                    {bookings.map((booking, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            key={booking._id}
                            className="border p-6 rounded-xl shadow-sm hover:shadow-md transition flex justify-between items-center bg-white"
                        >
                            <div>
                                <h3 className="font-bold text-xl text-gray-800">{booking.lot.name}</h3>
                                <p className="text-gray-500 font-medium">{booking.date} | {booking.startTime}</p>
                                <p className="text-gray-400 text-sm mt-1">Duration: {booking.duration}h</p>
                            </div>
                            <div className="text-right">
                                <p className="text-orange-600 font-extrabold text-2xl mb-2">₹{booking.totalPrice}</p>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${booking.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                    {booking.status}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </motion.div>
    );
};

export default UserDashboard;

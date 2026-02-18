const Booking = require('../models/Booking');
const ParkingLot = require('../models/ParkingLot');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
    const { lotId, date, startTime, duration, totalPrice } = req.body;

    const lot = await ParkingLot.findById(lotId);

    if (!lot) {
        res.status(404).json({ message: 'Parking lot not found' });
        return;
    }

    if (lot.availableSpots <= 0) {
        res.status(400).json({ message: 'No spots available' });
        return;
    }

    const booking = new Booking({
        user: req.user._id,
        lot: lotId,
        date,
        startTime,
        duration,
        totalPrice,
    });

    const createdBooking = await booking.save();

    // Decrease available spots
    lot.availableSpots = lot.availableSpots - 1;
    await lot.save();

    res.status(201).json(createdBooking);
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/my
// @access  Private
const getMyBookings = async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id }).populate('lot', 'name location address');
    res.json(bookings);
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
const getBookings = async (req, res) => {
    const bookings = await Booking.find({}).populate('user', 'id name').populate('lot', 'name');
    res.json(bookings);
};

module.exports = { createBooking, getMyBookings, getBookings };

const ParkingLot = require('../models/ParkingLot');

// @desc    Fetch all lots
// @route   GET /api/lots
// @access  Public
const getLots = async (req, res) => {
    const { location } = req.query;
    let query = {};

    if (location) {
        query = {
            $or: [
                { name: { $regex: location, $options: 'i' } },
                { location: { $regex: location, $options: 'i' } }
            ]
        };
    }

    const lots = await ParkingLot.find(query);
    res.json(lots);
};

// @desc    Fetch single lot
// @route   GET /api/lots/:id
// @access  Public
const getLotById = async (req, res) => {
    const lot = await ParkingLot.findById(req.params.id);

    if (lot) {
        res.json(lot);
    } else {
        res.status(404).json({ message: 'Lot not found' });
    }
};

// @desc    Create a lot
// @route   POST /api/lots
// @access  Private/Admin
const createLot = async (req, res) => {
    const {
        name,
        location,
        address,
        totalSpots,
        availableSpots,
        pricePerHour,
        features,
        image,
    } = req.body;

    const lot = new ParkingLot({
        name,
        location,
        address,
        totalSpots,
        availableSpots,
        pricePerHour,
        features,
        image,
    });

    const createdLot = await lot.save();
    res.status(201).json(createdLot);
};

// @desc    Delete a lot
// @route   DELETE /api/lots/:id
// @access  Private/Admin
const deleteLot = async (req, res) => {
    const lot = await ParkingLot.findById(req.params.id);

    if (lot) {
        await lot.remove();
        res.json({ message: 'Lot removed' });
    } else {
        res.status(404).json({ message: 'Lot not found' });
    }
};

module.exports = { getLots, getLotById, createLot, deleteLot };

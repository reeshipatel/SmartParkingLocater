const mongoose = require('mongoose');

const parkingLotSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        location: {
            type: String, // e.g., 'Downtown', 'Airport'
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        totalSpots: {
            type: Number,
            required: true,
        },
        availableSpots: {
            type: Number,
            required: true,
        },
        pricePerHour: {
            type: Number,
            required: true,
        },
        features: [String], // e.g., ['CCTV', 'Covered']
        image: {
            type: String,
            required: false,
        },
        latitude: {
            type: Number,
            required: true,
        },
        longitude: {
            type: Number,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const ParkingLot = mongoose.model('ParkingLot', parkingLotSchema);

module.exports = ParkingLot;

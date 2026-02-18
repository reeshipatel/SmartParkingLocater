const express = require('express');
const router = express.Router();
const {
    getLots,
    getLotById,
    createLot,
    deleteLot,
} = require('../controllers/lotController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getLots).post(protect, admin, createLot);
router.route('/:id').get(getLotById).delete(protect, admin, deleteLot);

module.exports = router;

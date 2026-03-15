const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const DailyRecord = require('../models/dailyRecord.model');
const auth = require('../middleware/auth');
const dailyRecordController = require('../controllers/report.controller');

/* ===================== DELETE RECORD ===================== */
router.delete('/:id', auth, dailyRecordController.deleteDailyRecord);

/* ===================== CREATE RECORD ===================== */
router.post('/', auth, async (req, res) => {
  try {
    const record = new DailyRecord(req.body);
    await record.save();

    return res.status(201).json({
      message: 'Record added',
      record,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server not responding' });
  }
});

/* ===================== GET ALL RECORDS ===================== */
router.get('/', auth, async (req, res) => {
  try {
    const records = await DailyRecord.find({ isDeleted: false })
      .populate('vehicle')
      .populate('driver')
      .populate('client')
      .sort({ date: -1 });

    return res.status(200).json(records); // ✅ PURE LIST
  } catch (err) {
    console.error('Get Daily Records Error:', err);
    return res.status(500).json({ message: 'Server not responding' });
  }
});

/* ===================== FILTER ===================== */
router.get('/filter', auth, async (req, res) => {
  try {
    const { month, year, client, driver, vehicle } = req.query;
    const query = { isDeleted: false };

    if (client) query.client = client;
    if (driver) query.driver = driver;
    if (vehicle) query.vehicle = vehicle;

    if (month && year) {
      query.date = {
        $gte: new Date(year, month - 1, 1),
        $lte: new Date(year, month, 0),
      };
    }

    const records = await DailyRecord.find(query).populate(
      'vehicle driver client'
    );

    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server not responding' });
  }
});

/* ===================== MONTHLY SUMMARY ===================== */
router.get('/summary/monthly', auth, async (req, res) => {
  try {
    const { month, year, client } = req.query;

    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0);

    const match = {
      isDeleted: false,
      date: { $gte: start, $lte: end },
    };

    if (client) {
      match.client = new mongoose.Types.ObjectId(client);
    }

    const summary = await DailyRecord.aggregate([
      { $match: match },
      {
        $group: {
          _id: null,
          totalDiesel: { $sum: '$dieselSpent' },
          totalBill: { $sum: '$billAmount' },
          totalDays: { $sum: 1 },
        },
      },
    ]);

    res.json(summary[0] || {});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server not responding' });
  }
});

module.exports = router;

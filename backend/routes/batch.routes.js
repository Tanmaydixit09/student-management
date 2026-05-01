const express = require('express');
const router = express.Router();
const { getBatches, getBatch, createBatch, updateBatch, deleteBatch } = require('../controllers/batch.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.use(protect);

router.get('/',       getBatches);
router.get('/:id',    getBatch);
router.post('/',      adminOnly, createBatch);
router.put('/:id',    adminOnly, updateBatch);
router.delete('/:id', adminOnly, deleteBatch);

module.exports = router;

const { Router } = require('express');
const { getResultHandler, getResultPdfHandler } = require('../controllers/resultController');

const router = Router();

router.get('/result/:id', getResultHandler);
router.get('/pdf/:id', getResultPdfHandler);

module.exports = router;

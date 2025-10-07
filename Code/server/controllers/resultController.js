const { getResultById, generatePdfPlaceholder } = require('../services/assessmentService');

const getResultHandler = (req, res, next) => {
  try {
    const { id } = req.params;
    res.json(getResultById(id));
  } catch (error) {
    next(error);
  }
};

const getResultPdfHandler = (req, res, next) => {
  try {
    const { id } = req.params;
    res.json(generatePdfPlaceholder(id));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getResultHandler,
  getResultPdfHandler,
};

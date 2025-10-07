const {
  getQuestionnaire,
  getAbilities,
  submitAnswers,
} = require('../services/assessmentService');

const getQuestionnaireHandler = (req, res, next) => {
  try {
    res.json(getQuestionnaire());
  } catch (error) {
    next(error);
  }
};

const getAbilitiesHandler = (req, res, next) => {
  try {
    res.json(getAbilities());
  } catch (error) {
    next(error);
  }
};

const submitAnswersHandler = (req, res, next) => {
  try {
    const payload = Array.isArray(req.body) ? req.body : req.body?.answers;
    const result = submitAnswers(payload);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getQuestionnaireHandler,
  getAbilitiesHandler,
  submitAnswersHandler,
};

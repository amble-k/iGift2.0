const { Router } = require('express');
const {
  getQuestionnaireHandler,
  getAbilitiesHandler,
  submitAnswersHandler,
} = require('../controllers/questionnaireController');

const router = Router();

router.get('/questions', getQuestionnaireHandler);
router.get('/abilities', getAbilitiesHandler);
router.post('/submit', submitAnswersHandler);
router.post('/match', submitAnswersHandler);

module.exports = router;

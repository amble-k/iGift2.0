const express = require('express');
const cors = require('cors');
const questionnaireRoutes = require('./routes/questionnaireRoutes');
const resultRoutes = require('./routes/resultRoutes');
const { notFoundHandler, errorHandler } = require('./utils/errors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.use('/api', questionnaireRoutes);
app.use('/api', resultRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;

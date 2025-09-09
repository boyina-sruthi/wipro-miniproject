const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Routes would be added here later
// app.use('/api/auth', require('./routes/auth.routes'));
// app.use('/api/todos', require('./routes/todo.routes'));

// Error handling middleware
app.use(errorHandler);

module.exports = app;
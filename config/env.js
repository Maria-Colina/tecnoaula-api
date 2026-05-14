require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3000,
  APP_NAME: process.env.APP_NAME || 'TecnoAula Formación API',
  NODE_ENV: process.env.NODE_ENV || 'development'
};
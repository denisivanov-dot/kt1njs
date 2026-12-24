require('dotenv').config();

module.exports = {
  inputFile: process.env.INPUT_FILE,
  outputFile: process.env.OUTPUT_FILE,
  minAge: Number(process.env.MIN_AGE),
  cityFilter: process.env.CITY_FILTER
};

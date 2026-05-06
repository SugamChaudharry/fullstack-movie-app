require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const methodOverride = require('method-override');

const Movie = require('./modle/Movie');
const { movies } = require('./routes/movies');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));


const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/movie-app';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => { console.error(err); process.exit(1); });

app.get('/', async (req, res) => {
  const movies = await Movie.find().sort({ createdAt: -1 });
  res.render('index', { movies });
});

app.use('/api/movies', movies);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
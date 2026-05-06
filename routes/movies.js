const express = require('express');
const router = express.Router();
const Movie = require('../modle/Movie');




router.get('/movies/new', (req, res) => {
  res.render('form', { movie: null });
});


router.post('/movies', async (req, res) => {
  try {
    await Movie.create(req.body);
    res.redirect('/');
  } catch (err) {
    res.send('Error: ' + err.message);
  }
});

router.get('/movies/:id/edit', async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  res.render('form', { movie });
});


router.put('/movies/:id', async (req, res) => {
  try {
    await Movie.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/');
  } catch (err) {
    res.send('Error: ' + err.message);
  }
});

router.delete('/movies/:id', async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.redirect('/');
});

module.exports = router;

const express = require('express');

const cards = express.Router();
const {
  getCards,
  createCard,
  deleteCars,
  cardLike,
  cardLikeRemove,
} = require('../controllers/card');

cards.get('/', getCards);
cards.post('/', createCard);
cards.delete('/:cardId', deleteCars);
cards.put('/:cardId/likes', cardLike);
cards.delete('/:cardId/likes', cardLikeRemove);

module.exports = cards;

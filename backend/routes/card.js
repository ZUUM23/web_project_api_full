const express = require('express');

const { getCards, createCard ,deleteCars , cardLike, cardLikeRemove } = require('../controllers/card.js');

const cards = express.Router();

cards.get('/', getCards);
cards.post('/', createCard);
cards.delete('/:cardId', deleteCars);
cards.put('/:cardId/likes', cardLike);
cards.delete('/:cardId/likes', cardLikeRemove);

module.exports = cards;

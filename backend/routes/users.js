const express = require('express');
const { celebrate, Joi } = require('celebrate');
const {
  getUser,
  getCurrentUserById,
  updateProfile,
  updateAvatar,
} = require('../controllers/user');
const { validateURL } = require('../utils/validator');

const usuarios = express.Router();

usuarios.get('/', getUser);
usuarios.get('/me', getCurrentUserById);
usuarios.get('/:id', getCurrentUserById);
usuarios.patch('/me', celebrate({
  body: Joi.object().keys({
    name: Joi.string().required(),
    about: Joi.string().min(2).max(20),
  }),
}), updateProfile);
usuarios.patch('/me/avatar', celebrate({
  body: Joi.object().keys({
    avatar: Joi.string().custom(validateURL),
  }),
}), updateAvatar);

module.exports = usuarios;

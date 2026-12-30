const mongoose = require('mongoose');
const validator = require('validator');

const avatarRegex = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*\.(?:jpg|jpeg|png|webp|gif|svg|avif)(?:\?.*)?|[-a-zA-Z0-9()@:%_+.~#?&//=]*)$/i;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
    default: 'Jacques Cousteau',
  },
  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
    default: 'Explorador',
  },
  avatar: {
    type: String,
    default: 'https://i.pinimg.com/236x/1d/ca/bf/1dcabf9331384532e92def080c2fa5e0.jpg',
    validate: {
      validator(v) {
        return avatarRegex.test(v);
      },
      message: 'pon una Url valida',
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: (value) => validator.isEmail(value),
      message: 'el email o la password no son validos',
    },
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
});

module.exports = mongoose.model('user', userSchema);

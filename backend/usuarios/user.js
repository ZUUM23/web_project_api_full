const mongoose = require("mongoose");
const validator = require("validator");
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    //  required: true,
    minlength: 2,
    maxlength: 30,
    default: "Jacques Cousteau",
  },
  about: {
    type: String,
    //  required: true,
    minlength: 2,
    maxlength: 30,
    default: "Explorador",
  },
  avatar: {
    type: String,
    default: "https://example.com/images/avatar.jpg",
    validate: {
      validator: function (v) {
        return /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*\.(?:jpg|jpeg|png|webp|gif|svg|avif)(?:\?.*)?|[-a-zA-Z0-9()@:%_+.~#?&//=]*)$/i.test(
          v,
        );
      },
      message: "pon una Url valida",
    },
  },

  //  avatar: {
  //   type: String,
  //   default: "https://example.com/images/avatar.jpg",
  //   validate: {
  //     validator: function (v) {
  //       try {
  //         const parsed = new URL(v);
  //         return parsed.protocol === "http:" || parsed.protocol === "https:";
  //       } catch {
  //         return false;
  //       }
  //     },
  //     message: "pon una Url valida",
  //   },
  // },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: (value) => validator.isEmail(value),
      message: "el email o la password no son validos",
    },
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
});
module.exports = mongoose.model("user", userSchema);

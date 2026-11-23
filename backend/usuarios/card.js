const mongoose = require('mongoose');
const cardSchema = new mongoose.Schema({
  name:{
    type:String,
    minlength: 2,
    maxlength: 30,
    required: true,
  },
  link:{
    type:String,
    required:true,
      validate:{ validator: function (v){
     return  /^https?:\/\/(www\.)?[a-zA-Z0-9\._~:\/?\%\#\[\]\@!$&'()*+,;=]+$/.test(v)
},  message: 'pon una Url valida', }
  },
  owner:{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required:true,
   },

  likes:[{
     type: mongoose.Schema.Types.ObjectId,
     ref: 'User',
    required: true,
    default: [],
  }],
  createdAt:{
    type:Date,
     default: Date.now,
  }

})

module.exports = mongoose.model('card', cardSchema);
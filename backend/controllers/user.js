const user = require("../usuarios/user");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");

dotenv.config();
// const  petteruser = (req, res )=>{
//   user.find({})
//   .then((usuario) => res.send(usuario))
//    .catch((err)=> res.status(500).send({message:'error'}))
// }

// const petterUserById = (req, res) => { user.findById(req.params.id).then((usuario) => { if (!usuario) { res.status(404).send({ message: 'ID de usuario no encontrado' }); return; } res.send(usuario); }).catch(() => res.status(500).send({ message: 'Ha ocurrido un error en el servidor' })) };
// const updateAvatar = (req, res) => {const{avatar} =req.body; user.findByIdAndUpdate(req.user._id,{ avatar },{ new: true, runValidators: true },).orFail(new Error('NotFound')).then((updatedUser) => res.status(200).send(updatedUser)).catch((err) => {if (err.message === 'NotFound') { return res.status(404).send({ message: 'avatar no encontrado' });} else if (err.name === 'ValidationError') { return res.status(400).send({message:'avatar no encontrado'}) } return res.status(500).send({ message: 'Error del servidor' }); });}

// const updateProfile =(req,res )=> {  const { name, about } = req.body; user.findByIdAndUpdate(req.user._id,{ name, about }, { new: true, runValidators: true },).orFail(new Error('NotFound')).then((updatedUser) => res.status(200).send(updatedUser)).catch((err) => {if (err.message === 'NotFound') { return res.status(404).send({ message: 'usuario no encontrado' });}else if (err.name === 'ValidationError') { return res.status(400).send({message:'datos no validos'}) } return res.status(500).send({ message: 'Error del servidor' }); });}

const getUser = async (req, res, next) => {
  try {
    const perfil = await user.find({}).select("+password");
    if (!perfil) {
      return res
        .status(404)
        .json({ message: "usuario o contraseña no encontrados" });
    }

    res.status(200).json({ message: "mira tu perfil" });
  } catch (error) {
    next(error);
  }
};

const getCurrentUserById = async (req, res, next) => {
  try {
    const miId = await user.findById(req.user.id);
    if (!miId) {
      return res
        .status(404)
        .json({ message: "usuario o contraseña no encontrados" });
    }

    res.status(200).json({ message: "esta es tu informacion", miId });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const { name, about, avatar, email, password } = req.body;
    const bcryptPasswor = await bcrypt.hash(password, 10);
    const crearUsers = await user.create({
      name,
      about,
      avatar,
      email,
      password: bcryptPasswor,
    });
    if (!crearUsers) {
      return res
        .status(401)
        .json({ message: "usuario o contraseña no encontrados" });
    }

    res.status(200).json({
      message: "usuario creado",
    });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const { name, about } = req.body;
    const update = await user.findByIdAndUpdate(
      req.user.id,
      { name, about },
      { new: true, runValidators: true },
    );
    if (!update) {
      const error = new Error("usuario no encontrado");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      message: "actualizacion exitosa",
      user: update,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      error.statusCode = 400;
    }
    next(error);
  }
};

// const login =(req, res)=>{
//     const { email,password } = req.body;
//       user.findOne({email}).then((usuario)=>
//         res.status(200).send(usuario) )
//       .catch((err) =>
//         res.status(400).send({ message: err.message }));
//      }

const updateAvatar = async (req, res, next) => {
  try {
    const { avatar } = req.body;
    const avatarInf = await user.findByIdAndUpdate(
      req.user.id,
      { avatar },
      { new: true, runValidators: true },
    );
    if (!avatarInf) {
      const error = new Error("usuario no encontrado");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      message: "actualizacion de avatar exitosa",
      user: avatarInf,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      error.statusCode = 400;
    }
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const userfaund = await user.findOne({ email }).select("+password");
    if (!userfaund) {
      return res
        .status(401)
        .json({ message: "usuario o contraseña no encontrados" });
    }

    const bcryptCompare = await bcrypt.compare(password, userfaund.password);
    if (!bcryptCompare) {
      return res
        .status(401)
        .json({ message: "usuario o contraseña no encontrados" });
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res
        .status(500)
        .json({ message: "Falta configurar JWT_SECRET en el servidor" });
    }
    const token = jwt.sign(
      {
        id: userfaund._id,
        email: userfaund.email,
      },
      secret,
      {
        expiresIn: "1h",
      },
    );
    res.status(200).json({
      message: "login valido",
      token,
    });
  } catch (error) {
    next(error);
  }
};
module.exports = {
  updateAvatar,
  getUser,
  getCurrentUserById,
  updateProfile,
  login,
  createUser,
};

const card = require("../usuarios/card.js");

// const getCards = (req, res) => {card.find({}).then((cardsData) => res.send(cardsData)).catch((err) => { if(err.name === 'CastError') { res.status(400).send({ message: 'Los datos proporcionados no son válidos' }); } else { res.status(500).send({ message: 'Ha ocurrido un error en el servidor' }); }})};
// const createCard = (req,  res) =>{const {name,link } = req.body; const owner = req.user._id; card.create({name,link,owner }).then((item) => res.status(201).send(item)).catch((err) => res.status(400).send({ message: err.message })); }
// const deleteCard = (req,res)=>{ card. findByIdAndDelete(req.params.cardId).orFail(new Error('NotFound')).then((item)=>  res.status(200).send(item)).catch((err) => {if (err.message === 'NotFound') { return res.status(404).send({ message: 'Publicación no encontrada' });} else if(err.name ==='CastError'){ return res.status(400).send({ message: 'card no encontrada' }); } return res.status(500).send({ message: 'Error del servidor' }); });}
// const cardLike = (req,  res) =>{card.findByIdAndUpdate( req.params.cardId, { $addToSet: { likes: req.user._id } }, { new: true },).orFail(new Error('NotFound')).then((updatedPost) => res.send(updatedPost)).catch((err) => {if (err.message === 'NotFound') { return res.status(404).send({ message: 'Publicación no encontrada' });} return res.status(500).send({ message: 'Error del servidor' }); });}
// const cardLikeRemove = (req, res)=> {card.findByIdAndUpdate( req.params.cardId, { $pull: { likes: req.user._id } }, { new: true },).orFail(new Error('NotFound')).then((updatedPost) => res.send(updatedPost)).catch((err) => {if (err.message === 'NotFound') { return res.status(404).send({ message: 'Publicación no encontrada' });} return res.status(500).send({ message: 'Error del servidor' }); });}

const getCards = async (req, res, next) => {
  try {
    const infCard = await card.find({});
    res.status(200).json(infCard);
  } catch (error) {
    next(error);
  }
};

const createCard = async (req, res, next) => {
  try {
    const { name, link } = req.body;
    const owner = req.user._id || req.user.id;
    const crearCards = await card.create({ name, link, owner });

    res.status(201).json({
      message: "card creada con exito",
      card: crearCards,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      error.statusCode = 400;
    }
    next(error);
  }
};

const deleteCars = async (req, res, next) => {
  try {
    const deleterMiCards = await card.findById(req.params.cardId);
    if (!deleterMiCards) {
      return res.status(404).json({ message: "No puedes borrar esta tarjeta" });
    }

    if (deleterMiCards.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: "No puedes borrar esta tarjeta" });
    }

    const deleterMiCard = await card.findByIdAndDelete(req.params.cardId);
    if (!deleterMiCard) {
      return res.status(404).json({ message: "card no encontada" });
    }
    res.status(200).json({ message: "card borrada con exito" });
  } catch {
    next(error);
  }
};

const cardLike = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const likeCard = await card.findByIdAndUpdate(
      req.params.cardId,
      { $addToSet: { likes: userId } },
      { new: true },
    );
    if (!likeCard) {
      const error = new Error("card no encontrado");
      error.statusCode = 404;
      return next(error);
    }

    res
      .status(200)
      .json({ message: "card likeada con exito", card: likeCard, likeCard });
  } catch (error) {
    next(error);
  }
};

const cardLikeRemove = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const removeLikeCard = await card.findByIdAndUpdate(
      req.params.cardId,
      { $pull: { likes: userId } },
      { new: true },
    );
    if (!removeLikeCard) {
      const error = new Error("card no encontrado");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      message: "card borrada con exito",
      card: removeLikeCard,
      removeLikeCard,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCards, createCard, deleteCars, cardLike, cardLikeRemove };

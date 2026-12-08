const card = require('../usuarios/card');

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
      message: 'card creada con exito',
      card: crearCards,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      error.statusCode = 400;
    }
    next(error);
  }
};

const deleteCars = async (req, res, next) => {
  try {
    const deleterMiCards = await card.findById(req.params.cardId);
    if (!deleterMiCards) {
      return res.status(404).json({ message: 'No puedes borrar esta tarjeta' });
    }

    if (deleterMiCards.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'No puedes borrar esta tarjeta' });
    }

    const deleterMiCard = await card.findByIdAndDelete(req.params.cardId);
    if (!deleterMiCard) {
      return res.status(404).json({ message: 'card no encontada' });
    }
    return res.status(200).json({ message: 'card borrada con exito' });
  } catch (error) {
    return next(error);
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
      const error = new Error('card no encontrado');
      error.statusCode = 404;
      return next(error);
    }

    return res
      .status(200)
      .json({ message: 'card likeada con exito', card: likeCard, likeCard });
  } catch (error) {
    return next(error);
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
      const error = new Error('card no encontrado');
      error.statusCode = 404;
      return next(error);
    }

    return res.status(200).json({
      message: 'card borrada con exito',
      card: removeLikeCard,
      removeLikeCard,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getCards,
  createCard,
  deleteCars,
  cardLike,
  cardLikeRemove,
};

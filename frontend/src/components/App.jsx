import { use, useEffect, useState } from "react";
import Header from "./Header/Header.jsx";
import Main from "./Main/Main.jsx";
import ".././blocks/loader.css";
import Footer from "./Footer/Footer.jsx";
// import Api from "../utils/Api.js";
import InfoTooltip from "./InfoTooltip/InfoTooltip.jsx";
import api from ".././utils/Api.js";
import CurrentUserContext from "../contexts/CurrentUserContext.js";
import { Route, Routes, useNavigate } from "react-router-dom";
import Login from "./Login/Login.jsx";
import Register from "./Register/Register.jsx";
import ProtectedRoute from "./Protected/ProtectedRoute.jsx";
import { registerUser, authorize, checkToken } from "../utils/registerUser.js";
function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [cards, setCards] = useState([]);
  const [popup, setPopup] = useState(null);
  const [login, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const [isInfoTooltipOpen, setIsInfoTooltipOpen] = useState(false);
  const [isCheckinAuth, setIsCheckinAuth] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setIsLoggedIn(false);
      setIsCheckinAuth(false);
      return;
    }
    checkToken(token)
      .then((res) => {
        console.log(res);
        const userEmail = res.miId.email || res.email || "";
        setEmail(userEmail);
        setIsLoggedIn(true);
        navigate("/", { replace: true });
      })
      .catch((error) => {
        console.error(error);
        localStorage.removeItem("token");
        setIsLoggedIn(false);
      })
      .finally(() => {
        setIsCheckinAuth(false);
      });
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      return;
    }
    Promise.all([api.getUserInfo(), api.getInitialCards()])
      .then(([userData, initialCards]) => {
        const profile = userData.miId || userData.user || userData;
        setCurrentUser(profile);
        console.log(initialCards);

        setCards(initialCards);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [login]);
  console.log("avatar actual:", currentUser?.avatar, currentUser);
  function handleOpenPopup(nextPopup) {
    setPopup(nextPopup);
  }
  const handleCloseInfoTooltip = () => {
    setIsInfoTooltipOpen(false);
  };
  function handleClosePopup() {
    setPopup(null);
  }

  function handleUpdateUser(data) {
    api
      .profileUpdateUser(data)
      .then((res) => {
        setCurrentUser(res.miId || res.user || res);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  function handleCardLike(card) {
    const userId = currentUser?._id || currentUser?.id;
    console.log(card);

    const isLiked =
      card.likes?.some((id) => id === userId) ?? Boolean(card.isLiked);

    api
      .changeLikeCardStatus(card._id, !isLiked)
      .then((res) => {
        const updatedCard =
          res.card || res.likeCard || res.removeLikeCard || res;
        setCards((state) =>
          state.map((c) => (c._id === card._id ? updatedCard : c)),
        );
      })
      .catch((error) => console.error(error));
  }
  function handleCardDelete(card) {
    api
      .deleteCardsApi(card._id)
      .then(() => {
        setCards((state) => state.filter((c) => c._id !== card._id));
      })
      .catch((error) => console.error(error));
  }

  function handleAddPlaceSubmit(data) {
    api
      .addSendLetter(data)
      .then((res) => {
        const createdCard = res.card || res;
        setCards((state) => [createdCard, ...state]);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  const onUpdateAvatar = (userData) => {
    (async () => {
      await api.updateProfilePicture(userData).then((res) => {
        setCurrentUser(res.miId || res.user || res);
        handleClosePopup();
        console.log(res.user.avatar);
      });
    })();
  };
  const handleRegister = (email, password) => {
    registerUser(email, password)
      .then((data) => {
        setIsSuccess(true);
        setIsInfoTooltipOpen(true);
        console.log(data, "bien hecho");
        navigate("/signin");
      })
      .catch((error) => {
        setIsSuccess(false);
        setIsInfoTooltipOpen(true);
        console.error(error);
      });
  };
  function handleLogin(email, password) {
    authorize(email, password)
      .then((data) => {
        setIsLoggedIn(true);
        navigate("/", { replace: true });
        setEmail(email);
      })
      .catch((error) => {console.error(error)
        setIsSuccess(false);
        setIsInfoTooltipOpen(true);
      });
  }

  const handleSignOut = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("token");
    setCards([])
    setCurrentUser(null)
    navigate("/signin");

  };
  if (isCheckinAuth) {
    return <div className="loader"></div>;
  }
  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        cards,
        handleUpdateUser,
        onUpdateAvatar,
        handleAddPlaceSubmit,
        handleCardDelete,
        handleCardLike,
        popup,
        setPopup,
      }}
    >
      <div className="page__content">
        <Header login={login} email={email} handleSignOut={handleSignOut} />
        <InfoTooltip
          isOpen={isInfoTooltipOpen}
          isSuccess={isSuccess}
          onClose={handleCloseInfoTooltip}
        />
        <Routes>
          <Route path="/signin" element={<Login onLogin={handleLogin} />} />
          <Route
            path="/signup"
            element={<Register onRegister={handleRegister} />}
          />
          <Route
            path="/"
            element={
              <ProtectedRoute login={login}>
                <Main />
              </ProtectedRoute>
            }
          />
        </Routes>

        <Footer />
      </div>
    </CurrentUserContext.Provider>
  );
}
export default App;

import {  use, useEffect, useState } from "react";
import Header from "./Header/Header.jsx";
import Main from "./Main/Main.jsx";
import Footer from "./Footer/Footer.jsx";
// import Api from "../utils/Api.js";
import InfoTooltip from "./InfoTooltip/InfoTooltip.jsx";
import api from ".././utils/Api.js";
import CurrentUserContext from "../contexts/CurrentUserContext.js";
import {Route, Routes , useNavigate} from "react-router-dom";
import Login from "./Login/Login.jsx";
import Register from "./Register/Register.jsx";
import ProtectedRoute from "./Protected/ProtectedRoute.jsx";
import {registerUser, authorize,checkToken } from "../utils/registerUser.js"
function App() {

  const [currentUser, setCurrentUser] = useState(null);
  const [cards, setCards] = useState([]);
  const [popup, setPopup] = useState(null);
  const [login, setIsLoggedIn]= useState(false)
 const navigate = useNavigate();
  const  [isInfoTooltipOpen, setIsInfoTooltipOpen ]= useState(false)

const [isSuccess, setIsSuccess]= useState(false)
const [email, setEmail] = useState("")
 
  useEffect(() => {
    Promise.all([api.getUserInfo(), api.getInitialCards()])
      .then(([userData, initialCards]) => {
        setCurrentUser(userData);
        setCards(initialCards);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  function handleOpenPopup(nextPopup) {
    setPopup(nextPopup);
  }
const handleCloseInfoTooltip= ()=>{
  setIsInfoTooltipOpen(false)
}
  function handleClosePopup() {
    setPopup(null);
  }

  function handleUpdateUser(data) {
    api
      .profileUpdateUser(data)
      .then((newData) => {
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  function handleCardLike(card) {
    api
      .changeLikeCardStatus(card._id, !card.isLiked)
      .then((newCard) => {
        setCards((state) =>
          state.map((c) => (c._id === card._id ? newCard : c)),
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
      .then((newCard) => {
        setCards((state) => [newCard, ...state]);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  const onUpdateAvatar = (userData) => {
    (async () => {
      await api.updateProfilePicture(userData).then((newImg) => {
        setCurrentUser(newImg);
        handleClosePopup();
        console.log(newImg);
      });
    })();
  };
 const handleRegister = (email, password)=>{
  registerUser(email, password).then((data) => { setIsSuccess(true); setIsInfoTooltipOpen(true);  console.log(data, "bien hecho"); navigate("/signin")}).catch((error) =>{setIsSuccess(false);setIsInfoTooltipOpen(true); console.error(error)});
 }
 function handleLogin (email, password) {
 authorize(email, password).then((data) => {setIsLoggedIn(true); navigate("/",{replace:true}); setEmail(email )}).catch((error) => console.error(error));
 }
 
const handleSignOut =()=>{
  setIsLoggedIn(false);
    localStorage.removeItem("token");
   navigate("/signin")
}
    
 
useEffect(() => {
  const token = localStorage.getItem("token");
  if (!token) return;

  checkToken(token)
    .then((res) => {
      const userEmail = res.data?.email || res.email || "";
      setEmail(userEmail);
      setIsLoggedIn(true);
      navigate("/", { replace: true });
    })
    .catch((error) => {
      console.error(error);
      localStorage.removeItem("token");
      setIsLoggedIn(false);
    });
}, [navigate]);

  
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
        <Header  login={login} email={email} handleSignOut ={handleSignOut} />
        <InfoTooltip isOpen={isInfoTooltipOpen} isSuccess={isSuccess} onClose={handleCloseInfoTooltip} />
        <Routes >
          
        <Route path="/signin" element={<Login onLogin={handleLogin}/>}/>
         <Route path="/signup" element={<Register onRegister={handleRegister}/>  }/>
        <Route path="/" element={<ProtectedRoute  login={login}>
         <Main />
          </ProtectedRoute>}/>
        </Routes>
        
        <Footer />
      </div>
    </CurrentUserContext.Provider>
    
  );
}
export default App;

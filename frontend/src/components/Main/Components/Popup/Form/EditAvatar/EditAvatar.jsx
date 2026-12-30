import { useState, useContext, useRef, useEffect } from "react";
import "../../../../../../blocks/popup.css";
import CurrentUserContext from "../../../../../../contexts/CurrentUserContext";

export default function EditAvatar() {
  const { currentUser, onUpdateAvatar } = useContext(CurrentUserContext);
  const avatar = useRef(null);
  const [error, setError] = useState("");
  useEffect(() => {
    handleChange();
    console.log("input.validationMessage");
  }, []);

  function handleChange() {
    const input = avatar.current;
    if (!input.validity.valid) {
      console.log(input.validationMessage);
      setError(input.validationMessage);
    } else {
      setError("");
    }
  }
  function handleSubmit(e) {
    e.preventDefault();
    onUpdateAvatar({ avatar: avatar.current.value.trim() });
  }
  return (
    <form className="popup__form" onSubmit={handleSubmit} noValidate>
      <input
        type="url"
        className="popup__input popup__input_type_card-name"
        minLength="2"
        maxLength="200"
        ref={avatar}
        required
        name="avatar"
        placeholder="URL"
        onChange={handleChange}
        // value={avatar}
        // onChange={handleImgChange}
      />
      <span className="place-name-input-error popup__input-error">{error}</span>
      <button className="button popup__button" type="submit" disabled={error}>
        Guardar
      </button>
    </form>
  );
}

import { useState, useContext } from "react";
import CurrentUserContext from "../../../../../../contexts/CurrentUserContext";

export default function EditProfile() {
  const userContext = useContext(CurrentUserContext);
  const { currentUser, handleUpdateUser } = userContext; // Obtiene el objeto currentUser

  // const [name, setName] = useState(currentUser.name);
  // const [description, setDescription] = useState(currentUser.about);
  const [isValid, setIsValid] = useState(false);
  const [value, setValue] = useState({
    name: "",
    description: "",
  });
  const [error, setError] = useState({
    name: "",
    description: "",
  });

  function handleChange(event) {
    console.log(event);

    const input = event.target;
    // const { name, value, validationMessage, form } = event;
    setValue((previous) => ({
      ...previous,
      [input.name]: input.value,
    }));

    setError((previous) => ({
      ...previous,
      [input.name]: input.validationMessage,
    }));

    setIsValid(input.form.checkValidity());
  }

  const handleSubmit = (event) => {
    event.preventDefault(); // Evita el comportamiento predeterminado del envío de formularios

    handleUpdateUser({ name: value.name, about: value.description }); // Actualiza la información del usuario
  };

  return (
    <form
      className="popup__form"
      name="profile-form"
      id="edit-profile-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__label">
        <input
          className="popup__input popup__input_type_name"
          id="owner-name"
          maxLength="40"
          minLength="2"
          name="name"
          placeholder="Nombre"
          type="text"
          required
          value={value.name} // Vincula name con la entrada
          onChange={handleChange} // Agrega el controlador onChange
        />
        <span className="popup__error" id="owner-name-error">
          {error.name}
        </span>
      </label>
      <label className="popup__label">
        <input
          className="popup__input popup__input_type_description"
          id="owner-description"
          maxLength="200"
          minLength="2"
          name="description"
          placeholder="Acerca de mí"
          required
          type="text"
          value={value.description} // Vincula description con la entrada
          onChange={handleChange} // Agrega el controlador onChange
        />
        <span className="popup__error" id="owner-description-error">
          {error.description}
        </span>
      </label>
      <button
        className="button popup__button"
        type="submit"
        disabled={!isValid}
      >
        Save
      </button>
    </form>
  );
}

import { useState, useContext } from "react";
import CurrentUserContext from "../../../../../../contexts/CurrentUserContext";

export default function NewCard() {
  const { handleAddPlaceSubmit } = useContext(CurrentUserContext);
  // const [name, setName] = useState("");
  // const [link, setLink] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [value, setValue] = useState({
    name: "",
    link: "",
  });
  const [error, setError] = useState({
    name: "",
    link: "",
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

  function handleSubmit(event) {
    event.preventDefault();
    handleAddPlaceSubmit({ name: value.name, link: value.link });
  }

  return (
    <form
      className="popup__form"
      name="card-form"
      id="new-card-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_card-name"
          id="card-name"
          maxLength="30"
          minLength="1"
          name="name"
          placeholder="Title"
          required
          type="text"
          value={value.name}
          onChange={handleChange}
        />
        <span className="popup__error" id="card-name-error">
          {error.name}
        </span>
      </label>
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_url"
          id="card-link"
          name="link"
          placeholder="Image link"
          required
          type="url"
          value={value.link}
          onChange={handleChange}
        />
        <span className="popup__error" id="card-link-error">
          {error.link}
        </span>
      </label>
      <button
        className="button popup__button"
        type="submit"
        disabled={!isValid}
      >
        Guardar
      </button>
    </form>
  );
}

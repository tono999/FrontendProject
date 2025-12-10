import "./Profile.css";
import perfil from "../../../images/profileimage.jpg";
import React from "react";

const Profile = ({ onCreateCard }) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [link, setLink] = React.useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newCard = { name, link };
    onCreateCard(newCard);

    setIsModalOpen(false);
    setName("");
    setLink("");
  }

  return (
    <div className="profile site__section">
      <img className="profile__image" src={perfil} alt="Avatar" />

      <div className="profile__details">
        <h1 className="profile__name">Andres Antonio Rodriguez Arreola</h1>
        <button className="profile__edit-btn" type="button"></button>
        <p className="profile__bio">Description</p>
      </div>

      <button
        className="profile__add-place-btn"
        type="button"
        onClick={() => setIsModalOpen(true)}
      ></button>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>
              ✕
            </button>

            <h2>Add a new card</h2>

            <form className="modal-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Title"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="url"
                placeholder="Image URL"
                required
                value={link}
                onChange={(e) => setLink(e.target.value)}
              />

              <button type="submit">Add</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;

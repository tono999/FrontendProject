import "./Main.css";
import Profile from "./Profile/Profile";
import CardContainer from "./CardContainer/CardContainer";

const Main = (props) => {
  const { cards, handleDeleteCard, handleUpdateCard, handleCreateCard } = props;

  return (
    <main className="main">
      <section className="traveler">
        <Profile onCreateCard={handleCreateCard} /> {/* ✔ NOMBRE CORRECTO */}
      </section>

      <section className="gallery">
        <CardContainer
          cards={cards}
          handleDeleteCard={handleDeleteCard}
          handleUpdateCard={handleUpdateCard}
        />
      </section>
    </main>
  );
};

export default Main;

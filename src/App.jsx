import { AppContext } from "./components/Context/AppContext";
import Header from "./components/Header/Header";
import "./App.css";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import api from "./dataProvider/api";
import { useEffect, useState } from "react";

function App() {
  const [cards, setCards] = useState([]);

  // CARGAR CARDS
  useEffect(() => {
    (async () => {
      try {
        const data = await api.getAllCards();
        setCards(data);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  // ELIMINAR CARD
  async function handleDeleteCard(card) {
    try {
      await api.deleteCard(card._id);
      setCards((cards) => cards.filter((c) => c._id !== card._id));
    } catch (error) {
      console.error(error);
    }
  }

  // LIKE
  async function handleUpdateCard(card) {
    const likeFinal = !card.like;

    try {
      await api.updateCard(card._id, likeFinal);

      const nueva = { ...card, like: likeFinal };

      setCards((prev) =>
        prev.map((c) => (c._id === nueva._id ? nueva : c))
      );
    } catch (error) {
      console.error(error);
    }
  }

  // ⭐ CREAR CARD
  async function handleCreateCard(newCard) {
    try {
      const createdCard = await api.createCard(newCard);
      setCards((cards) => [createdCard, ...cards]);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <AppContext.Provider value={{ cards, setCards }}>
      <div className="app">
        <Header />
        <Main
          cards={cards}
          handleDeleteCard={handleDeleteCard}
          handleUpdateCard={handleUpdateCard}
          handleCreateCard={handleCreateCard}   // ⬅️ AQUI LO MANDAS
        />
        <Footer />
      </div>
    </AppContext.Provider>
  );
}

export default App;

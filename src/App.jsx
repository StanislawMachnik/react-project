import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import Search from './components/Search.jsx'
import Profile from './components/Profile.jsx'
import Deck from './components/Deck.jsx'
import LearningMode from './components/LearningMode.jsx'
import Navigation from './components/Navigation.jsx'
import ErrorElement from './ErrorElement.jsx'
import { useState } from 'react'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
 const [deck, setDeck] = useState(() => {
    const savedDeck = localStorage.getItem("userDeck");
    return savedDeck ? JSON.parse(savedDeck) : [];
  });

  let flashcardsCount = 0;
  if(isLoggedIn){
    flashcardsCount = deck.length;
  }

  const toggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <>
          <Navigation isLoggedIn={isLoggedIn} onToggleLogin={toggleLogin} flashcardCount={flashcardsCount} />
          <Search isLoggedIn={isLoggedIn} deck={deck} setDeck={setDeck}/>
        </>
      ),
      errorElement: <ErrorElement />,
    },
    {
      path: '/profil',
      element: (
        <>
          <Navigation isLoggedIn={isLoggedIn} onToggleLogin={toggleLogin} flashcardCount={flashcardsCount} />
          <Profile isLoggedIn={isLoggedIn} deck={deck}/>
        </>
      ),
    },
    {
      path: '/talia',
      element: (
        <>
          <Navigation isLoggedIn={isLoggedIn} onToggleLogin={toggleLogin} flashcardCount={flashcardsCount} />
          <Deck deck={deck} setDeck={setDeck} isLoggedIn={isLoggedIn}/>
        </>
      ),
    },
    {
      path: '/nauka',
      element: (
        <>
          <Navigation isLoggedIn={isLoggedIn} onToggleLogin={toggleLogin} flashcardCount={flashcardsCount} />
          <LearningMode isLoggedIn={isLoggedIn} deck={deck} setDeck={setDeck} />
        </>
      ),
    },
  ])

  return <RouterProvider router={router} />
}
export default App;
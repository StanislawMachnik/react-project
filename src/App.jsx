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
  const [flashcardsCount, setFlashcardsCount] = useState(0);

  const toggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <>
          <Navigation isLoggedIn={isLoggedIn} onToggleLogin={toggleLogin} flashcardCount={flashcardsCount} />
          <Search />
        </>
      ),
      errorElement: <ErrorElement />,
    },
    {
      path: '/profil',
      element: (
        <>
          <Navigation isLoggedIn={isLoggedIn} onToggleLogin={toggleLogin} flashcardCount={flashcardsCount} />
          <Profile />
        </>
      ),
    },
    {
      path: '/talia',
      element: (
        <>
          <Navigation isLoggedIn={isLoggedIn} onToggleLogin={toggleLogin} flashcardCount={flashcardsCount} />
          <Deck />
        </>
      ),
    },
    {
      path: '/nauka',
      element: (
        <>
          <Navigation isLoggedIn={isLoggedIn} onToggleLogin={toggleLogin} flashcardCount={flashcardsCount} />
          <LearningMode />
        </>
      ),
    },
  ])

  return <RouterProvider router={router} />
}
export default App;
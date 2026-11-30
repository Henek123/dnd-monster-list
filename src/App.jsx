import './App.css';
import React from 'react';
import Header from './components/Header';
import Main from './components/Main';
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const themeStorageKey = 'dnd-monster-list-theme';

function readTheme() {
  try {
    const storedTheme = localStorage.getItem(themeStorageKey);
    if (storedTheme === 'light' || storedTheme === 'dark') return storedTheme;
    if (storedTheme !== null) console.warn('Ignoring an invalid saved theme.');
  } catch (error) {
    console.warn('Unable to read the saved theme.', error);
  }
  return 'light';
}

function App() {
  const firebaseConfig = {
    
    apiKey: import.meta.env.REACT_APP_API_KEY,
    
    authDomain: import.meta.env.REACT_APP_AUTH_DOMAIN,
    
    projectId: import.meta.env.REACT_APP_PROJECT_ID,
    
    storageBucket: import.meta.env.REACT_APP_STORAGE_BUCKET,
    
    messagingSenderId: import.meta.env.REACT_APP_MESSAGING_SENDER_ID,
    
    appId: import.meta.env.REACT_APP_APP_ID,
    
    measurementId: import.meta.env.REACT_APP_MEASUREMENT_ID
    
  };
  const [userUID, setUserUID] = React.useState('')
  const [theme, setTheme] = React.useState(readTheme);
  React.useEffect(() => {
    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
      console.warn('Unable to save the theme.', error);
    }
  }, [theme]);
  // Initialize Firebase
  initializeApp(firebaseConfig);
  const auth = getAuth();

  return (
    <div className="App" id="main-container" data-theme={theme}>
      <Header
        auth={auth}
        setUserUID={setUserUID} 
        userUID={userUID}
        theme={theme}
        setTheme={setTheme}
      />
      <Main />
      <footer className="footer">
        <p>©2023, Built and designed by Artur Bieniek</p>
      </footer>
    </div>
  );
}

export default App;
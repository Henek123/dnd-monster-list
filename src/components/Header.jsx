import React from 'react'
import './styles/Header.css'
import Logo from "../img/logo.svg"
import LogInModal from './LogInModal'
import { signOut } from "firebase/auth";
import { Moon, Sun } from 'lucide-react';

export default function Header(props) {
  const [showLogInModal, setShowLogInModal] = React.useState(false);
  //handling logout
  function handleLogOut(){
    signOut(props.auth).then(() => {
        props.setUserUID('');
    }).catch((error) => {
        console.log(error)
    });
  }
  return (
    <header className='header'>
      <div className='logo-container'>
        <img src={Logo} alt='D&D logo' className='logo'/>
        <h1><span className='header-full-title'>Dungeons &amp; Dragons </span><span className='header-title'>Monster List</span><span className='header-short-title'>Monsters</span></h1>
      </div>
      <div className='header-btns'>
        <button type='button' className='theme-toggle-btn'
          aria-label={props.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          onClick={() => props.setTheme(previous => previous === 'light' ? 'dark' : 'light')}>
          {props.theme === 'light' ? <Moon aria-hidden='true' /> : <Sun aria-hidden='true' />}
        </button>
        {props.userUID ? 
          <button className='log-out-btn' onClick={handleLogOut}>Log Out</button> :
          <button className='log-in-btn' onClick={() => (setShowLogInModal(prevState => !prevState))}>Log In</button>
        }
        <button className='saved-monsters-btn'>Show Saved Monsters</button>
        <a className='return-btn' href='#main-container'>Return To Top</a>
      </div>
      {showLogInModal && 
            <LogInModal 
                setShowLogInModal={setShowLogInModal} 
                auth={props.auth} setUserUID={props.setUserUID} 
                userUID={props.userUID}
            />}
    </header>
  )
}

import { useState } from 'react'
import logo from "../assets/logo.png";
import './navbar.css'

function Navbar() {

  return (
    <>
    <div className="navbar">

        <div className="nav">
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">Sobre</a></li>
                <li><a href="#contact">Resumo</a></li>
                <li><a href="#projects">Portifolio</a></li>
                <li><a href="#projects">Contato</a></li>
            </ul>
        </div>
        <div className='Logo'>
          <img src={logo} alt="Logo" />
        </div>
    </div>
    </>
  )
}

export default Navbar

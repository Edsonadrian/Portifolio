import { useState } from 'react'
import Navbar from '../../components/navbar.jsx'
import './home.css'

function Home() {

  return (
    <>
  <Navbar />
  
    <section className="home">
      <h1>Bem-vindo</h1>
      <p>Eu sou Edson Adrian P. Soto</p>
      <p>Desenvolvedor Full-Stack</p>
      <div className="foto">
        <img src="#" alt="" />
      </div>
    </section>

    <section className="Sobre">
      <h2>Sobre mim</h2>
      <p>Sou um desenvolvedor apaixonado por criar soluções inovadoras e eficientes. Com experiência em diversas tecnologias, estou sempre buscando aprender e aprimorar minhas habilidades para entregar o melhor resultado possível.</p>
    </section>
 
    </>
  )
}

export default Home

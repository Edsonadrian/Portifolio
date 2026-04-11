import { useState } from 'react'
import Navbar from '../../components/navbar.jsx'
import './home.css'

function Home() {

  return (
    <>
  <Navbar />

  <div className="main">
    <section className="home">
      <h1>Bem-vindo</h1>
      <p>Eu sou Edson Adrian P. Soto</p>
      <p>Desenvolvedor Full-Stack</p>
      <div className="foto">
        <img src="#" alt="" />
      </div>
    </section>
  </div>
    </>
  )
}

export default Home

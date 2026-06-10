import { useState } from 'react'
import html5 from "../../assets/html5.png";
import css3 from "../../assets/Css3.png";
import js from "../../assets/Javascript.png";
import figma from "../../assets/figma.png";
import php from "../../assets/php.png";
import mysql from "../../assets/mysql.png";
import react from "../../assets/React.png";
import bootstrap from "../../assets/bootstrap.png";
import './home.css'

function Home() {

  return (
    <>
    <section className="home">
      <div className="bemvindo">
        <h1>Bem-vindo</h1>
        <p>Eu sou <strong className='nome'>Edson P. Soto</strong></p>
        <p>Desenvolvedor Full-Stack</p>
      </div>
      <div className="foto">
        <img src="#" alt="" />
      </div>
    </section>

    <section className="Sobre">
      <h2>Um pouco sobre mim</h2>
      <div className="mim">
        <p>
          Formado em Tecnico em informatica para internet, sou uma pessoa apaixonada por tecnologia, sou dedicado, proativo, aprendo rapido e gosto de trabalhar em equipe. Tenho experiência com desenvolvimento web, utilizando tecnologias como HTML, CSS, JavaScript e React. Estou sempre buscando aprender novas tecnologias e aprimorar minhas habilidades para me tornar um desenvolvedor cada vez melhor.
        </p>
        <a href="arquivo.pdf" download="#">Curriculo</a>
      </div>
      
    </section>

    <section className='habilidades'>
      <h2>Conhecimentos</h2>
      <div className="cards">
        <div className="box" key={0}>
          <p>HTML 5</p>
          <img src={html5} alt="HTML 5" />
        </div>
        <div className="box" key="1">
          <p>CSS 3</p>
          <img src={css3} alt="CSS 3" />
        </div>
        <div className="box" key="2">
          <p>JavaScript</p>
          <img src={js} alt="JavaScript" />
        </div>
        <div className="box" key="3">
          <p>Figma</p>
          <img src={figma} alt="Figma" />
        </div>
        <div className="box" key="4">
          <p>PHP</p>
          <img src={php} alt="PHP" />
        </div>
          <div className="box" key="5">
          <p>MySQL</p>
          <img src={mysql} alt="MySQL" />
        </div>
         <div className="box" key="6">
          <p>React</p>
          <img src={react} alt="React" />
        </div>
          <div className="box" key="7">
            <p>Bootstrap</p>
            <img src={bootstrap} alt="Bootstrap" />
          </div>
      </div>

    </section>

    <section className='project'>
      <h2>Projetos</h2>
      <div className="cards-projects">
        <div className="box" id='project1'>
          <div className="cover">
            <img src="" alt="" />
            <div className="details">
              <p>Martopia</p>
              <div className="mini-languages">
                <img src="" alt="" />
                <img src="" alt="" />
                <img src="" alt="" />
                <img src="" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className='Contato'>
      <h2>Fale comigo</h2>
        <h3>Edson P. Soto</h3>
        <p>Varzea Paulista, SP</p>
        <div className="tel">
          <p>+55 11 95117-3389</p>
          <p>edsonadriansoto@gmail.com</p>
          </div>
          <div className="social">
            <a target="_blank"  href="https://www.linkedin.com/in/mayconblopes/">
            <i class="bi bi-linkedin"></i>
            </a>
            <a target="_blank" href="https://github.com/edsonadriansoto">
              <i class="bi bi-github"></i>
            </a>
            <a target='_blank' href="">
              <i class="bi bi-whatsapp"></i>
            </a>
            <a target="_blank" href="https://www.instagram.com/edsonadriansoto/">
              <i class="bi bi-instagram"></i>
            </a>
          </div>
    </section>
 
    </>
  )
}

export default Home

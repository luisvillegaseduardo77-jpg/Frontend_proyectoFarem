import React from 'react'
import "./Nav.css";
import logo from '../assets/img/logo.png'

const Nav = () => {
  return (
    <nav className='nav'>

            <div class="logo">
                <img src={logo} alt="logo" />
                <span>FAREM</span>
            </div>

            <ul class="linksBarra">
                <li>
                    <a href="inicio.html"><i class="fas fa-home"></i> Inicio </a>
                </li>
                <li>
                    <a href="examenes.html"><i class="fas fa-file-medical"></i> Exámenes</a>
                </li>
                <li>
                    <a href="especialistas.html"><i class="fas fa-users"></i> Especialistas</a>
                </li>
                <li>
                    <a href="historial.html"><i class="fas fa-history"></i> Historial</a>
                </li>
            </ul>
            <div class="botonesBarra">
                
                <div class="contNotific">

                    <div class="notificacion" onclick="abrirNotificaciones()">
                        <span><i class="fa-solid fa-bell"></i></span>
                        <span class="contador" id="contador">3</span>
                    </div>
                        

                    <div class="panel" id="panel">
                        <h3>Notificaciones</h3>
                        <ul id="lista">
                            
                        </ul>
                    </div>
                </div>

                <div class="contenedor-usuario">
                    <button class="usuario" onclick="abrirUsuario()">S</button>

                    <div class="dropdown-menu" id="menuUsuario">
                        <div class="enlace">
                            <a href="#" class="dropdown-item" id="btnEditarPerfil">
                                <i class="fas fa-user"></i> Editar perfil
                            </a>
                            <a href="#" class="dropdown-item">
                                <i class="fas fa-sign-out-alt"></i> Cerrar sesión
                            </a>
                        </div>
                    </div>
                </div>
                <button onclick="abrirMenu()" class="btnMenu"><i class="fas fa-bars"></i></button>
            </div>
        </nav>
  )
}

export default Nav

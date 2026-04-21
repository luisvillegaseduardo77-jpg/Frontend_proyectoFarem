import React from 'react'
import "./Contenido.css";

const Continido = () => {
  return (
    <main className='contenedor'>
        <h1>Especialistas</h1>

            <div class="card">
                <div class="icono">J</div>

                <div class="info">
                    <div>
                        <h3>Nombre:</h3>
                        <p>Juan Alejandro Parra</p>
                    </div>

                    <div>
                        <h3>Especialidad:</h3>
                        <p>Hemograma</p>
                    </div>

                    <div>
                        <h3>Experiencia:</h3>
                        <p>5 Años</p>
                    </div>
                    <div>
                        <h3>Precio examen:</h3>
                        <p>$ 30.000</p>
                    </div>
                </div>
            </div>
            
        </main>

  )
}

export default Continido

// Importación de la librería React necesaria para crear componentes
import React from "react";

// Importación del archivo de estilos CSS específico para el dashboard del paciente
// Permite definir la apariencia visual del componente
import "../../src/styles/DashboardPaciente.css";
import fotoPerfil from "../../imagen/Img/perfil.png";

// Este componente representa la pantalla principal del paciente
const DashboardPaciente = () => {
  return (
    <section id="dashboard" aria-label="Panel principal del paciente">

      <header className="perfil" aria-label="Perfil del paciente">
        <h1>Sr.Kelly Arenas</h1> 
      </header>

{/* Contiene la imagen de perfil y los datos básicos */}
      <div className="resumen-perfil" aria-label="Resumen del perfil del paciente">
        <img
          src={fotoPerfil}
          alt="Mi foto de perfil"
          className="foto-perfil"
        />

        <h2>Datos del Paciente</h2>
        <p>Edad: 25 años</p>
        <p>Documento: 123456757</p>
      </div>

 {/* Formulario de selección de opciones del paciente */}
      {/* Permite al usuario interactuar con las funcionalidades del sistema */}
      <form
        id="form-seleccion-opciones"
        aria-labelledby="formulario-seleccion-titulo"
      >
        <h2 id="formulario-seleccion-titulo">
          Seleccione la opción de su interés:
        </h2>

        <div>
          <label htmlFor="seleccion-perfil">Mi perfil:</label>
          <select id="seleccion-perfil" name="perfil" required defaultValue="">
            <option value="" disabled>
              Seleccione...
            </option>
            <option value="datos-personales">Datos personales</option>
            <option value="historial-citas">Historial de citas</option>
            <option value="solicitar-historia-clinica">
              Solicitar Historia Clínica
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="seleccion-agendar">Agendar cita:</label>
          <select id="seleccion-agendar" name="agendar" required defaultValue="">
            <option value="" disabled>
              Seleccione...
            </option>
            <option value="agendar-cita-medica">
              Agendar cita médica
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="seleccion-soporte">Soporte o ayuda:</label>
          <select id="seleccion-soporte" name="soporte" required defaultValue="">
            <option value="" disabled>
              Seleccione...
            </option>
            <option value="soportes-ayuda">Soportes / ayuda</option>
            <option value="soporte-tecnico">Soporte técnico</option>
            <option value="servicio-al-cliente">Servicio al cliente</option>
            <option value="quejas-sugerencias">Quejas y sugerencias</option>
          </select>
        </div>
      </form>

    </section>
  );
};


// Exportación del componente para que pueda ser utilizado en otros módulos
export default DashboardPaciente;
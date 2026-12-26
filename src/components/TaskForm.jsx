import { useState } from 'react';

function TaskForm({ onAgregar }) {

    // Estado del campo de texto
    const [titulo, setTitulo] = useState('');

    // Capturar cambios en el input
    function manejarCambio(event) {

        setTitulo(event.target.value);

    }

    // Procesar el formulario
    function manejarEnvio(event) {

        event.preventDefault();

        const tituloLimpio = titulo.trim();

        if (tituloLimpio === '') {
            return;
        }

        onAgregar(tituloLimpio);

        setTitulo('');

    }

    return (

        <form
            className="formulario"
            onSubmit={manejarEnvio}
        >

            <label htmlFor="titulo">
                Nueva tarea
            </label>

            <div className="grupo-input">

                <input
                    type="text"
                    id="titulo"
                    placeholder="Escribe una tarea..."
                    required
                    value={titulo}
                    onChange={manejarCambio}
                />

                <button type="submit">
                    Agregar
                </button>

            </div>

        </form>

    );

}

export default TaskForm;
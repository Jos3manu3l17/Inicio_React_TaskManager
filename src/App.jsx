import { useState } from 'react';
import './App.css';

import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TareasIniciales from './components/Items';


function App() {

    // Estado principal de las tareas
    const [tareas, setTareas] = useState(TareasIniciales);

    // Registrar una nueva tarea
    function agregarTarea(titulo) {

        const nuevaTarea = {
            id: Date.now(),
            titulo: titulo,
            completada: false
        };

        setTareas((tareasActuales) => [
            ...tareasActuales,
            nuevaTarea
        ]);

    }

    return (

        <main className="contenedor">

            <Header
                titulo="Mi administrador de tareas"
                subtitulo="Organiza y administra tus actividades"
            />

            <TaskForm
                onAgregar={agregarTarea}
            />

            <TaskList
                tareas={tareas}
            />

        </main>

    );

}

export default App;
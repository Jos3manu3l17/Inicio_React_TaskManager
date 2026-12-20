import './App.css';

import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

// Datos iniciales de nuestra aplicación
const tareasIniciales = [
    {
        id: 1,
        titulo: "Estudiar componentes de React",
        completada: true
    },
    {
        id: 2,
        titulo: "Aprender el funcionamiento de Props",
        completada: false
    },
    {
        id: 3,
        titulo: "Practicar useState",
        completada: false
    }
];

function App() {

    return (
        <main className="contenedor">

            <Header
                titulo="Mi administrador de tareas"
                subtitulo="Organiza y administra tus actividades"
            />

            <TaskForm />

            <TaskList tareas={tareasIniciales} />

        </main>
    );

}

export default App;
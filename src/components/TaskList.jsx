import TaskItem from './TaskItem';

function TaskList({ tareas }) {

    return (
        <section className="seccion-tareas">

            <h2>Mis tareas</h2>

            {tareas.length === 0 ? (

                <p>No tienes tareas registradas.</p>

            ) : (

                <ul className="lista-tareas">

                    {tareas.map((tarea) => (

                        <TaskItem
                            key={tarea.id}
                            tarea={tarea}
                        />

                    ))}

                </ul>

            )}

        </section>
    );

}

export default TaskList;
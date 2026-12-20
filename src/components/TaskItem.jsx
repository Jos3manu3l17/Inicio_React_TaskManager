function TaskItem({tarea}) {
    return (
        <li className="tarea">
            <div>
                <h3>{tarea.titulo}</h3>
                <span>
                    {tarea.completada ? "Completada" : "Pendiente"}
                </span>
            </div>
        </li>
    )
}

export default TaskItem;
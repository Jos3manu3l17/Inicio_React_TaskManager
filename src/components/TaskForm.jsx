function TaskForm() {

    return (
        <form className="formulario">

            <label htmlFor="titulo">
                Nueva tarea
            </label>

            <div className="grupo-input">

                <input
                    type="text"
                    id="titulo"
                    placeholder="Escribe una tarea..." required
                />

                <button type="button">
                    Agregar
                </button>

            </div>

        </form>
    );

}

export default TaskForm;
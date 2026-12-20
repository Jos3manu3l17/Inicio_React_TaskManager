function Header({titulo, subtitulo}) {

    return (
        <header className="header">
            <div>
                <h1>{titulo}</h1>
                <h1>{subtitulo}</h1>
            </div>
            <span className="etiqueta">
                TaskManager
            </span>

        </header>
    );
}

export default Header;
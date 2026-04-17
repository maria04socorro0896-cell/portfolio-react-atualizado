import { useState } from "react";

function Header() {
const [light, setLight] = useState(false);

function toggleTheme() {
    setLight(!light);
    document.body.classList.toggle("light-theme");
}

return (
    <header>
    <h1>Maria do Socorro</h1>

    <nav>
        <ul>
        <li><a href="#sobre">Sobre Mim</a></li>
        <li><a href="#projetos">Projetos</a></li>
        <li><a href="#contato">Contato</a></li>
        </ul>

        <button onClick={toggleTheme}>
        {light ? "🌙" : "☀️"}
        </button>
    </nav>
    </header>
);
}

export default Header;
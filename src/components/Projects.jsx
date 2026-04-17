function Projects() {

const projetos = [
    {
    titulo: "Projeto 1: Site de Portfólio",
    descricao: "Desenvolvi este site usando HTML, CSS e JS.",
    link: "https://github.com/maria04socorro0896-cell"
    },
    {
    titulo: "Projeto 2: Sistema Escolar",
    descricao: "Sistema para gestão escolar.",
    link: "https://github.com/maria04socorro0896-cell"
    }
];

return (
    <section id="projetos">
    <h2>Meus Projetos</h2>

    <div className="projetos-container">
        {projetos.map((projeto, index) => (
        <article className="card-projeto" key={index}>
            <h3>{projeto.titulo}</h3>
            <p>{projeto.descricao}</p>
            <a href={projeto.link} target="_blank" rel="noopener noreferrer">
            Ver Projeto
            </a>
        </article>
        ))}
    </div>
    </section>
);
}

export default Projects;
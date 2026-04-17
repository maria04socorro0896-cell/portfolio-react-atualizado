function Contato() {

function enviar(e) {
    e.preventDefault();

    const nome = e.target.nome.value;
    const email = e.target.email.value;
    const mensagem = e.target.mensagem.value;

    if (!nome || !email || !mensagem) {
    alert("Preencha todos os campos!");
    } else {
    alert("Mensagem enviada!");
    e.target.reset();
    }
}

return (
    <section id="contato">
    <h2>Contato</h2>

    <form onSubmit={enviar}>
        <div className="campo">
        <label>Nome:</label>
        <input name="nome" />
        </div>

        <div className="campo">
        <label>Email:</label>
        <input name="email" />
        </div>

        <div className="campo">
        <label>Mensagem:</label>
        <textarea name="mensagem"></textarea>
        </div>

        <button type="submit">Enviar</button>
    </form>
    </section>
);
}

export default Contato;
export default function Contato() {
    return (
      <div>
        <h1>Contato</h1>
  
        <form className="form">
          <input type="text" placeholder="Nome" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Mensagem"></textarea>
          <button type="submit">Enviar</button>
        </form>
      </div>
    );
  }
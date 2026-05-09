import { useState } from "react";
import "./App.css";

function App() {
  const [tela, setTela] = useState("inicio");

  return (
    <div>
      <header className="topo">
        <div className="logo">💼 EmpregaSimples</div>

        <nav>
          <button onClick={() => setTela("inicio")}>Início</button>
          <button onClick={() => setTela("vagas")}>Vagas</button>
          <button onClick={() => setTela("curriculo")}>Cadastrar Currículo</button>
        </nav>
      </header>

      {tela === "inicio" && (
        <main className="home">
          <section>
            <h1>EmpregaSimples</h1>
            <p>Conectando pessoas a oportunidades e promovendo trabalho decente para todos.</p>

            <button className="botao-grande" onClick={() => setTela("vagas")}>
              Ver vagas
            </button>
          </section>

          <img src="/trabalho.jpg" className="imagem-grande" />
        </main>
      )}

      {tela === "vagas" && (
        <main className="conteudo">
          <h1>Vagas disponíveis</h1>
          <p>Oportunidades de trabalho decente para você crescer.</p>

          <div className="cards">
            <div className="card">
              <h2>Atendente administrativo</h2>
              <p>Empresa Bem Atender</p>
              <span>CLT</span>
              <p>Atendimento ao público, organização de documentos e suporte administrativo.</p>
              <button className="botao-card-1">Ver detalhes</button>
            </div>

            <div className="card">
              <h2>Desenvolvedor júnior</h2>
              <p>Tech Solutions</p>
              <span>PJ</span>
              <p>Desenvolvimento de aplicações web, manutenção de sistemas e suporte técnico.</p>
              <button className="botao-card-2">Ver detalhes</button>
            </div>

            <div className="card">
              <h2>Designer freelancer</h2>
              <p>Cria Design</p>
              <span>Freelancer</span>
              <p>Criação de artes digitais, identidade visual e materiais para redes sociais.</p>
              <button className="botao-card-3">Ver detalhes</button>
            </div>
          </div>
        </main>
      )}

      {tela === "curriculo" && (
        <main className="conteudo formulario-area">
          <section>
            <h1>Cadastro de Currículo</h1>
            <p>Preencha seus dados e aumente suas chances de conseguir boas oportunidades.</p>
          </section>

          <form className="formulario">
            <p>Nome</p>
            <input placeholder="Digite seu nome completo" />

            <p>E-mail</p>
            <input placeholder="Digite seu melhor e-mail" />

            <p>Área de interesse</p>
            <select>
              <option>Selecione sua área de interesse</option>
              <option>Administração</option>
              <option>Tecnologia</option>
              <option>Design</option>
            </select>

            <p>Breve resumo profissional</p>
            <textarea placeholder="Fale um pouco sobre sua experiência, habilidades e objetivos..." />

            <button className="botao-enviar">Enviar currículo</button>
          </form>
        </main>
      )}

      <footer>
        Trabalho decente transforma vidas e constrói um futuro melhor para todos.
      </footer>
    </div>
  );
}

export default App;
// src/client/components/Signup.js
import React, { Component } from 'react';
import { browserHistory } from 'react-router';
import SignupAPI from '../logicas/SignupAPI';

export default class Signup extends Component {

  constructor(props) {
    super(props);
    this.state = {
      login: '',
      senha: '',
      confirmacao: '',
      urlPerfil: '',
      erros: [],
      mensagem: ''
    };
  }

  atualizaCampo = (campo) => (event) => {
    this.setState({ [campo]: event.target.value });
  };

  validaCampos() {
    const erros = [];

    const { login, senha, confirmacao, urlPerfil } = this.state;

    // todos obrigatórios – HTML5 já bloqueia, mas reforçamos
    if (!login || !senha || !confirmacao || !urlPerfil) {
      erros.push('Todos os campos são obrigatórios.');
    }

    // login não pode ser igual à senha
    if (login && senha && login === senha) {
      erros.push('O login não pode ser igual à senha.');
    }

    // senha deve bater com confirmação
    if (senha && confirmacao && senha !== confirmacao) {
      erros.push('A senha não confere com a confirmação.');
    }

    // validação da URL por regex
    const urlRegex = /^https?:\/\/.+/i;
    if (urlPerfil && !urlRegex.test(urlPerfil)) {
      erros.push('A URL do perfil deve ser uma URL válida iniciando com http ou https.');
    }

    return erros;
  }

  envia = (event) => {
    event.preventDefault();

    // Validações HTML5 (required/pattern)
    const form = event.target;
    if (!form.checkValidity()) {
      // força o browser a mostrar as mensagens nativas também
      form.reportValidity();
      return;
    }

    const erros = this.validaCampos();
    if (erros.length > 0) {
      this.setState({ erros });
      return;
    }

    const { login, senha, urlPerfil } = this.state;

    SignupAPI.cadastra({ login, senha, urlPerfil })
      .then(() => {
        this.setState({
          mensagem: 'Cadastro realizado com sucesso!',
          erros: [],
          login: '',
          senha: '',
          confirmacao: '',
          urlPerfil: ''
        });

        // redireciona para login
        browserHistory.push('/?msg=cadastro realizado com sucesso, faça login.');
      })
      .catch(error => {
        // em erro, mostra mensagem e limpa o formulário
        this.setState({
          mensagem: error.message || 'Erro ao realizar cadastro.',
          erros: [],
          login: '',
          senha: '',
          confirmacao: '',
          urlPerfil: ''
        });
      });
  };

  render() {
    return (
      <div className="signup-box">
        <h1 className="header-logo">Instalura</h1>

        {this.state.mensagem && (
          <span className="signup-mensagem">{this.state.mensagem}</span>
        )}

        {this.state.erros.length > 0 && (
          <ul className="signup-erros">
            {this.state.erros.map((erro, index) => (
              <li key={index}>{erro}</li>
            ))}
          </ul>
        )}

        <form className="signup-form" onSubmit={this.envia} noValidate>
          <input
            type="text"
            placeholder="Login"
            required
            value={this.state.login}
            onChange={this.atualizaCampo('login')}
          />

          <input
            type="password"
            placeholder="Senha"
            required
            value={this.state.senha}
            onChange={this.atualizaCampo('senha')}
          />

          <input
            type="password"
            placeholder="Confirmação da senha"
            required
            value={this.state.confirmacao}
            onChange={this.atualizaCampo('confirmacao')}
          />

          <input
            type="url"
            placeholder="URL do perfil (imagem)"
            required
            value={this.state.urlPerfil}
            onChange={this.atualizaCampo('urlPerfil')}
            pattern="https?://.*"
            title="Informe uma URL válida iniciando com http ou https."
          />

          <input type="submit" value="Cadastrar" />
        </form>
      </div>
    );
  }
}

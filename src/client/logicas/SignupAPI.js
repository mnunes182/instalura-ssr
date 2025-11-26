// src/client/logicas/SignupAPI.js
import 'isomorphic-fetch';

export default class SignupAPI {

  static cadastra({ login, senha, urlPerfil }) {
    const requestInfo = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-AUTH-TOKEN': '' // string vazia, conforme enunciado
      },
      body: JSON.stringify({ login, senha, urlPerfil })
    };

    return fetch('http://localhost:8080/usuarios', requestInfo)
      .then(response => {
        if (!response.ok) {
          throw new Error('Não foi possível realizar o cadastro');
        }
        return response.json();
      });
  }
}

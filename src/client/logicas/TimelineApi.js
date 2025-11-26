import { listagem, comentario, like, notifica, apaga } from '../actions/actionCreator';
import 'isomorphic-fetch';

export default class TimelineApi {

  static lista(urlPerfil) {
    return dispatch => {
      return fetch(urlPerfil)
        .then(response => response.json())
        .then(fotos => {
          dispatch(listagem(fotos));
          return fotos;
        })
        .catch(err => dispatch(notifica('Erro ao carregar fotos')));
    };
  }

  static comenta(fotoId, textoComentario) {
    return dispatch => {
      const requestInfo = {
        method: 'POST',
        body: JSON.stringify({ texto: textoComentario }),
        headers: new Headers({
          'Content-Type': 'application/json'
        })
      };

      return fetch(
        `http://localhost:8080/api/fotos/${fotoId}/comment?X-AUTH-TOKEN=${localStorage.getItem('auth-token')}`,
        requestInfo
      )
        .then(response => {
          if (response.ok) return response.json();
          throw new Error("Não foi possível comentar");
        })
        .then(novoComentario => {
          dispatch(comentario(fotoId, novoComentario));
          return novoComentario;
        })
        .catch(error =>
          dispatch(notifica(error.message || 'Erro ao comentar'))
        );
    };
  }

  static like(fotoId) {
    return dispatch => {
      return fetch(
        `http://localhost:8080/api/fotos/${fotoId}/like?X-AUTH-TOKEN=${localStorage.getItem('auth-token')}`,
        { method: 'POST' }
      )
        .then(response => {
          if (response.ok) return response.json();
          throw new Error("Não foi possível realizar o like");
        })
        .then(liker => {
          dispatch(like(fotoId, liker));
          return liker;
        })
        .catch(error =>
          dispatch(notifica(error.message || 'Erro ao dar like'))
        );
    };
  }

  static pesquisa(login) {
    return dispatch => {
      return fetch(`http://localhost:8080/api/public/fotos/${login}`)
        .then(response => response.json())
        .then(fotos => {

          if (fotos.length === 0)
            dispatch(notifica('Usuário não encontrado'));
          else
            dispatch(notifica('Usuário encontrado'));

          dispatch(listagem(fotos));
          return fotos;
        })
        .catch(error =>
          dispatch(notifica('Erro ao pesquisar usuário'))
        );
    };
  }

  static apaga(fotoId) {
    return dispatch => {
      const requestInfo = {
        method: 'DELETE',
        headers: new Headers({
          'X-AUTH-TOKEN': localStorage.getItem('auth-token')
        })
      };

      return fetch(`http://localhost:8080/api/fotos/${fotoId}`, requestInfo)
        .then(response => {
          if (!response.ok)
            throw new Error('Não foi possível apagar a foto');

          dispatch(apaga(fotoId));
          dispatch(notifica('Foto apagada com sucesso!'));
        })
        .catch(error =>
          dispatch(notifica(error.message || 'Erro ao apagar foto'))
        );
    };
  }
}

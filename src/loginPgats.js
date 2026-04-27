export const usuariosCadastrados = [
  {
    id: 1,
    nome: 'Thiago Castilho',
    email: 'thiago.castilho@pgats.com',
    senha: 'pgats1',
    expirado: false
  },
  {
    id: 2,
    nome: 'Júlio de Lima',
    email: 'julio.lima@pgats.com',
    senha: 'pgats2',
    expirado: false
  },
  {
    id: 3,
    nome: 'Matheus Leão',
    email: 'matheus.leao@pgats.com',
    senha: 'pgats3',
    expirado: false
  },
  {
    id: 4,
    nome: 'Dennys Matos',
    email: 'dennys.matos@pgats.com',
    senha: 'pgats4',
    expirado: false
  },
  {
    id: 5,
    nome: 'Usuário Expirado',
    email: 'usuario.expirado@pgats.com',
    senha: 'pgats5',
    expirado: true
  }
];

export function realizarLogin(email, senha) {
  const mensagemSucesso = 'Usuário logado com sucesso!';
  const mensagemCredenciaisInvalidas = 'Email ou senha incorretos!';
  const mensagemUsuarioExpirado = 'Credenciais expiradas!';

  for (let i = 0; i < usuariosCadastrados.length; i++) {
    const usuarioAtual = usuariosCadastrados[i];

    if (usuarioAtual.email == email) {

      if (usuarioAtual.expirado) {
        return mensagemUsuarioExpirado;
      }

      if (usuarioAtual.senha != senha) {
        return mensagemCredenciaisInvalidas;
      }

      return mensagemSucesso;
    }
  }
  return mensagemCredenciaisInvalidas;
}

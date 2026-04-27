import { realizarLogin, usuariosCadastrados } from '../src/loginPgats.js';
import assert from 'node:assert';

describe('Testes de login no site PGATS', () => {
  // Teste 1: Sucesso
  it('Validar que usuário com credenciais válidas consegue realizar login', () => {
    // Arrange
    const mensagemEsperada = 'Usuário logado com sucesso!';
    const usuarioValido = usuariosCadastrados[0];

    // Act
    const mensagemRecebida = realizarLogin(usuarioValido.email, usuarioValido.senha);

    // Assert
    assert.equal(mensagemRecebida, mensagemEsperada);
  });

  // Teste 2: Credencial expirada
  it('Validar que uma mensagem de erro é informada ao tentar logar com credenciais expiradas', () => {
    // Arrange
    const mensagemEsperada = 'Credenciais expiradas!';
    const usuarioExpirado = usuariosCadastrados[4];

    // Act
    const mensagemRecebida = realizarLogin(usuarioExpirado.email, usuarioExpirado.senha);

    // Assert
    assert.equal(mensagemRecebida, mensagemEsperada);
  });
  // Teste 3: Usuário não encontrado
  it('Validar que uma mensagem de erro é informada ao tentar logar com usuário inexistente', () => {
    // Arrange
    const mensagemEsperada = 'Email ou senha incorretos!';
    const emailInexistente = 'usuario.inexistente@pgats.com';
    const senha = usuariosCadastrados[4].senha;

    // Act
    const mensagemRecebida = realizarLogin(emailInexistente, senha);

    // Assert
    assert.equal(mensagemRecebida, mensagemEsperada);
  });
  // Teste 4: Senha incorreta para o usuário encontrado
  it('Validar que uma mensagem de erro é informada ao tentar logar com usuário existente e senha inválida', () => {
    // Arrange
    const mensagemEsperada = 'Email ou senha incorretos!';
    const email = usuariosCadastrados[2].email;
    const senhaInvalida = 'senhaInvalida';

    // Act
    const mensagemRecebida = realizarLogin(email, senhaInvalida);

    // Assert
    assert.equal(mensagemRecebida, mensagemEsperada);
  });
});
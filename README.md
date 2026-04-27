# Desafio Valendo 2 Pontos na Nota Final

### Pré-requisitos:

Declare um vetor contendo informações sobre usuários de um site, contendo as propriedades: id, nome, email, senha e expirado (booleano, pode ser true ou false). Adicione ao menos um dos usuários como expirado sendo true.

### Desafio:

Construa uma função para realizar login. Quem usar a função deverá receber uma mensagem dizendo que o login foi realizado com sucesso caso exista um usuário com email e senha iguais aos informados. A função deve dizer que as credenciais expiraram caso expirado for true. A função também tem que dizer que as credenciais estão incorretas caso o email não exista ou a senha esteja incorreta para aquele email.

### Testes:

Escreva 4 testes:

1. Sucesso
2. Credencial expirada
3. Usuário não encontrado
4. Senha incorreta para o usuário encontrado

### Exemplo:

1. fazerLogin('email@existente.com', 'senhaCerta123'); -> 'Login realizado com sucesso'
2. fazerLogin('credencial@expirada.com', 'senhaCerta123'); -> 'Renove suas credenciais'

### Entrega:

Suba seu código no Github e entregue o link via plataforma do **PGATS** até o dia **10 de maio às 23:59:59**.

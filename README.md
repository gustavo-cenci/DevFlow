# DevFlow

Sistema de gerenciamento de projetos e produtividade.

## Desenvolvedor
- Nome: Gustavo Cenci
- Curso: Técnico em Desenvolvimento de Sistemas
- Turma: ADS 2026
- Instituição: SENAI

## Tecnologias utilizadas
- HTML
- CSS
- JavaScript
- Node.js
- Express
- MySQL

## Funcionalidades
- Cadastro de projetos
- Edição e exclusão de projetos
- Controle de orçamento
- Validação de campos
- Indicador de força da senha
- Modo claro e escuro
- Cronômetro Pomodoro
- Barra visual de força da senha

## Como executar

### 1. Configurar o banco de dados
1. Abra o MySQL Workbench.
2. Conecte-se ao servidor MySQL.
3. Abra o arquivo `database.sql`.
4. Execute o script para criar o banco de dados e a tabela `projetos`.

### 2. Executar o backend
1. Abra o terminal.
2. Acesse a pasta `backend`.
3. Execute `npm install` para instalar as dependências.
4. Execute `node server.js` para iniciar o servidor.

### 3. Abrir o frontend
1. Abra a pasta `frontend`.
2. Execute o arquivo `index.html` no navegador.
3. O sistema estará disponível para utilização.

## Rotas da API

| Método | Rota | Função |
|---|---|---|
| GET | /projetos | Listar projetos |
| POST | /projetos | Cadastrar projeto |
| PUT | /projetos/:id | Atualizar projeto |
| DELETE | /projetos/:id | Excluir projeto |

## Servidor

O backend utiliza a porta 3000.

Endereço da API:
http://localhost:3000/projetos

## Capturas de tela

### Modo Claro
![DevFlow - Modo Claro](captura_de_tela/modo-claro.png)

### Modo Escuro
![DevFlow - Modo Escuro](captura_de_tela/modo-escuro.png)
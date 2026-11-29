# DevFlow

Sistema de gerenciamento de projetos e produtividade.

## Desenvolvedor
- Nome: Gustavo Cenci
- Curso: Técnico em Desenvolvimento de Sistemas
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

## Como executar

1. Importe o arquivo database.sql no MySQL Workbench.
2. Abra a pasta backend no terminal.
3. Execute npm install.
4. Execute node server.js.
5. Abra o frontend/index.html no navegador.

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
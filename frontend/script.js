const API_URL = 'http://localhost:3000/projetos';

const formProjeto = document.querySelector('#formProjeto');
const listaProjetos = document.querySelector('#listaProjetos');

const projetoId = document.querySelector('#projetoId');
const codigo = document.querySelector('#codigo');
const titulo = document.querySelector('#titulo');
const descricao = document.querySelector('#descricao');
const orcamento = document.querySelector('#orcamento');
const chaveAcesso = document.querySelector('#chaveAcesso');

const LIMITE_ORCAMENTO = 5000;
let projetosAtuais = [];
let tempoRestante = 25 * 60;
let intervaloPomodoro = null;
let ciclosConcluidos = 0;
let bloqueioAntispam = false;

document.addEventListener('DOMContentLoaded', () => {
    carregarProjetos();
});

async function carregarProjetos(){
    try{
        const resposta = await fetch(API_URL);

        if(!resposta.ok){
            throw new Error('Erro ao buscar projetos');
        }
        const projetos = await resposta.json();
        projetosAtuais = projetos;
        atualizarOrcamento(projetos);
        listaProjetos.innerHTML = '';

        projetos.forEach(projeto => {
            const linha = document.createElement('tr');

            linha.innerHTML = `
                <td>${projeto.id}</td>
                <td>${projeto.codigo}</td>
                <td>${projeto.titulo}</td>
                <td>${projeto.descricao}</td>
                <td>${projeto.orcamento}</td>
                <td>
                    <button class="btn-editar" data-id="${projeto.id}">Editar</button>
                    <button class="btn-excluir" data-id="${projeto.id}">Excluir</button>
                </td>
            `;
            listaProjetos.appendChild(linha);
        });
    }
    catch (erro){
        console.error('Erro', erro);
        alert('Não foi possível carregar os projetos.');
    }
};

listaProjetos.addEventListener('click', (evento) => {
    const id = evento.target.dataset.id;

    if(evento.target.classList.contains('btn-editar')){
        editarProjeto(Number(id));
    }
    if(evento.target.classList.contains('btn-excluir')){
        excluirProjeto(Number(id));
    }
});

async function editarProjeto(id){
    try{
        const resposta = await fetch(API_URL);

        if(!resposta.ok){
            throw new Error('Erro ao buscar projetos');
        }
        const projetos = await resposta.json();

        const projeto = projetos.find(p => p.id === id);

        if(!projeto){
            alert('Projeto não encontrado.');
            return;
        }
        projetoId.value = projeto.id;
        codigo.value = projeto.codigo;
        titulo.value = projeto.titulo;
        descricao.value = projeto.descricao;
        orcamento.value = projeto.orcamento;
        chaveAcesso.value = projeto.chave_acesso;

        atualizarBotaoSalvar();
        document.querySelector('#btnSalvar').textContent = 'Atualizar Projeto';
        formProjeto.scrollIntoView({ behavior: 'smooth' });
    }
    catch (erro){
        console.error('Erro', erro);
        alert('Erro ao carregar os dados dos projetos.');
    }
};

formProjeto.addEventListener('submit', async (event) => {
    event.preventDefault();

    const dados = {
        codigo: codigo.value,
        titulo: titulo.value,
        descricao: descricao.value,
        orcamento: Number(orcamento.value),
        chave_acesso: chaveAcesso.value
    };

    const id = projetoId.value;
    const projetoAnterior = projetosAtuais.find(
        projeto => String(projeto.id) === id
    );

    const totalSemProjetoAtual = projetosAtuais.reduce((soma, projeto) => soma + Number(projeto.orcamento), 0) - Number(projetoAnterior?.orcamento || 0);
    const novoTotal = totalSemProjetoAtual + dados.orcamento;

    if(!Number.isFinite(dados.orcamento) || dados.orcamento <= 0){
        alert('Informe um Orçamento Válido!');
        return;
    };

    if(novoTotal > LIMITE_ORCAMENTO){
        alert('Orçamento Excedido! O limite disponível é de R$ 5.000,00');
        return;
    };

    const metodo = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    try{
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if(!resposta.ok){
            alert(resultado.mensagem || 'Erro ao salvar o projeto!');
            return;
        }

        alert(id ? 'Projeto atualizado com sucesso!' : 'Projeto criado com sucesso!');

        bloqueioAntispam = true;
        atualizarBotaoSalvar();
        setTimeout(() =>{
            bloqueioAntispam = false;
            atualizarBotaoSalvar();
        }, 3000);

        formProjeto.reset();
        projetoId.value = '';
        contadorDescricao.textContent = '0/140 Caracteres';
        document.querySelector('#btnSalvar').textContent = "Salvar Projeto";
        atualizarBotaoSalvar();
        carregarProjetos();
    }
    catch (erro){
        console.error(erro);
        alert('Não foi possível conectar ao servidor!');
    }
});

async function excluirProjeto(id){
    const confirmar = confirm('Tem certeza que deseja excluir este projeto?');

    if(!confirmar){
        return;
    }

    try{
        const resposta = await fetch(`${API_URL}/${id}`,{
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if(!resposta.ok){
            alert(resultado.mensagem || 'Erro ao excluir o projeto');
            return;
        }
        alert('Projeto excluído com sucesso!')
        carregarProjetos();
    }
    catch (erro){
        console.error(erro);
        alert('Não foi possível conectar ao servidor!');
    }
};

const contadorDescricao = document.querySelector('#contadorDescricao');
const btnSalvar = document.querySelector('#btnSalvar');

descricao.addEventListener('input', () => {
    const quantidadeRestante = 140 - descricao.value.length;
    contadorDescricao.textContent = `Restam ${quantidadeRestante} Caracteres`;
    atualizarBotaoSalvar();
});

const barraForca = document.querySelector('#barraForca');
const textoForcaSenha = document.querySelector('#textoForcaSenha');

chaveAcesso.addEventListener('input', () => {
    const senha = chaveAcesso.value;

    barraForca.classList.remove('fraca', 'media', 'forte');

    if(senha.length >= 12){
        textoForcaSenha.textContent = 'Força: Forte';
        barraForca.classList.add('forte');
    }else if(senha.length >= 8){
        textoForcaSenha.textContent = 'Força: Média';
        barraForca.classList.add('media');
    }else if(senha.length >= 4){
        textoForcaSenha.textContent = 'Força: Fraca';
        barraForca.classList.add('fraca');
    }else{
        textoForcaSenha.textContent = '';
    }
});

const btnMostrarSenha = document.querySelector('#btnMostrarSenha');

btnMostrarSenha.addEventListener('mousedown', () =>{
    chaveAcesso.type = 'text';
    btnMostrarSenha.setAttribute('aria-label', 'Ocultar Senha');
});

btnMostrarSenha.addEventListener('mouseup', () =>{
    chaveAcesso.type = 'password';
    btnMostrarSenha.setAttribute('aria-label', 'Mostrar Senha');
});

btnMostrarSenha.addEventListener('mouseleave', () =>{
    chaveAcesso.type = 'password';
    btnMostrarSenha.setAttribute('aria-label', 'Mostrar Senha');
});

const btnTema = document.querySelector('#btnTema');

btnTema.addEventListener('click', () =>{
    document.body.classList.toggle('modo-escuro');

    if(document.body.classList.contains('modo-escuro')){
        btnTema.textContent = 'Modo Claro';
    }
    else{
        btnTema.textContent = 'Modo Escuro';
    }
});

function atualizarOrcamento(projetos) {
    const total = projetos.reduce((soma, projeto) => {
        return soma + Number(projeto.orcamento);
    }, 0);

    const saldo = LIMITE_ORCAMENTO - total;
    const percentual = (total / LIMITE_ORCAMENTO) * 100;

    document.querySelector('#totalOrcamento').textContent = total;
    document.querySelector('#saldoDisponivel').textContent = saldo;
    document.querySelector('#progressoOrcamento').style.width = `${Math.min(percentual, 100)}%`;

    const aviso = document.querySelector('#avisoOrcamento');

    if(percentual >= 80){
        aviso.textContent = 'Atenção! Você já utilizou 80% ou mais do seu orçamento.';
        aviso.classList.add('visivel');
    } 
    else{
        aviso.textContent = '';
        aviso.classList.remove('visivel');
    }
};

function atualizarTempo(){
    const minutos = Math.floor(tempoRestante / 60);
    const segundos = tempoRestante % 60;

    document.querySelector('#tempoPomodoro').textContent =  `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`
};

document.querySelector('#btnIniciar').addEventListener('click', () =>{
    if (intervaloPomodoro !== null){
        return;
    }

    intervaloPomodoro = setInterval(() => {
        tempoRestante--;
        atualizarTempo();

        if (tempoRestante <= 0){
            clearInterval(intervaloPomodoro);
            intervaloPomodoro = null;
            ciclosConcluidos++;

            document.querySelector('#ciclosPomodoro').textContent = `Ciclos concluídos: ${ciclosConcluidos}`;
            document.querySelector('#tempoPomodoro').textContent = 'Ciclo Concluído!';
        }
    }, 1000);
});

document.querySelector('#btnPausar').addEventListener('click', () =>{
    clearInterval(intervaloPomodoro);
    intervaloPomodoro = null;
});

document.querySelector('#btnResetar').addEventListener('click', () =>{
    clearInterval(intervaloPomodoro);
    intervaloPomodoro = null;
    tempoRestante = 25 * 60;
    atualizarTempo();
});

function atualizarBotaoSalvar(){
    const descricaoValida = descricao.value.trim().length > 0 && descricao.value.length <= 140;
    btnSalvar.disabled = !descricaoValida || bloqueioAntispam;

    if(bloqueioAntispam){
        btnSalvar.textContent = 'Aguarde 3 segundos...';
    }
    else{
        btnSalvar.textContent = projetoId.value ? 'Atualizar Projeto' : 'Salvar Projeto';
    }
};

atualizarTempo();

const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/projetos', async (req, res) => {
    try{
        const q = "SELECT * FROM projetos";
        const [data] = await db.query(q);

        return res.status(200).json(data);
    } 
    catch (err){
        return res.status(500).json({
            mensagem:"Erro ao buscar projetos"
        });
    }
});

function validarProjeto(dados){
    const { codigo, titulo, descricao, orcamento, chave_acesso } = dados;

    if(!codigo?.trim() || !titulo?.trim() || !descricao?.trim() || !chave_acesso?.trim()){
        return 'Todos os campos são obrigatórios!';
    }
    if(descricao.length > 140){
        return 'A descrição deve ter no máximo 140 caracteres!';
    }
    if(!Number.isFinite(Number(orcamento)) || Number(orcamento) <= 0){
        return 'Informe um orçamento válido!';
    }
    return null;
};

app.post('/projetos', async (req, res) => {
    try{
        const erroValidacao = validarProjeto(req.body);

        if(erroValidacao){
            return res.status(400).json({
                mensagem: erroValidacao
            });
        }
        const q = 'INSERT INTO projetos (`codigo`, `titulo`, `descricao`, `orcamento`, `chave_acesso`) VALUES (?, ?, ?, ?, ?)';
        const values = [req.body.codigo, req.body.titulo, req.body.descricao, req.body.orcamento, req.body.chave_acesso];

        await db.query(q, values);
        return res.status(201).json('Projeto criado com sucesso!');
    } 
    catch (err){
        if(err.code === 'ER_DUP_ENTRY'){
            return res.status(409).json({
                mensagem:"Esse código de projeto já existe!"
            });
        }
        console.error(err);
        return res.status(500).json({
            mensagem:"Erro ao criar o projeto"
        });
    }
});

app.put('/projetos/:id', async (req, res) => {
    try{
        const erroValidacao = validarProjeto(req.body);
        
        if(erroValidacao){
            return res.status(400).json({
                mensagem: erroValidacao
            });
        }
        const projetoId = req.params.id;
        const q = 'UPDATE projetos SET `codigo` = ?, `titulo` = ?, `descricao` = ?, `orcamento` = ?, `chave_acesso` = ? WHERE id = ?';
        const values = [req.body.codigo, req.body.titulo, req.body.descricao, req.body.orcamento, req.body.chave_acesso];

        const [resultado] = await db.query(q, [...values, projetoId]);

        if(resultado.affectedRows === 0){
            return res.status(404).json({
                mensagem: 'Projeto não encontrado.'
            });
        }
        return res.status(200).json('Projeto atualizado com sucesso!');
    } 
    catch (err){
        if(err.code === 'ER_DUP_ENTRY'){
            return res.status(409).json({
                mensagem:"Esse código de projeto já existe!"
            });
        }
        console.error(err);
        return res.status(500).json({
            mensagem:"Erro ao atualizar o projeto"
        });
    }
});

app.delete('/projetos/:id', async (req, res) => {
    try{
        const projetoId = req.params.id;
        const q = 'DELETE FROM projetos WHERE id = ?';

        const [resultado] = await db.query(q, [projetoId]);

        if(resultado.affectedRows === 0){
            return res.status(404).json({
                mensagem: 'Projeto não encontrado.'
            });
        }
        return res.status(200).json('Projeto deletado com sucesso!');
    } 
    catch (err){
        console.error(err);
        return res.status(500).json({
            mensagem:"Erro ao deletar o projeto"
        });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
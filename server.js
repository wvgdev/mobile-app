const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express(); 
app.use(cors()); 
app.use(express.json());
app.use(express.static(__dirname));

const db = mysql.createConnection({
    host: 'ablang-db.cqaqwpm6pqly.us-east-1.rds.amazonaws.com',
    user: 'ablang_admin', 
    password: 'ablangadmin1240',
    database: 'ablang',
    ssl: {rejectUnauthorized: false}
});

db.connect((err) => {
    if(err) { console.error('Erro de conexão:', err); return; }
    console.log('Conexão realizada.');
});


app.post('/api/login', (req, res) => {
    const { identifier, password } = req.body;
    const query = 'SELECT * FROM users WHERE email = ? OR nickname = ?';
    db.query(query, [identifier, identifier], (err, results) => {
        if (err || results.length === 0 || results[0].password !== password) {
            return res.status(401).json({ error: 'Erro no login' });
        }
        res.json({ user: results[0] });
    });
});


app.post('/api/usuarios', (req, res) => {
    const {name, email, nickname, password} = req.body;

    const checkQuery = 'SELECT id FROM users WHERE email = ? OR nickname = ?';
    
    db.query(checkQuery, [email, nickname], (err, results) => {
        if (err) {
            console.error('Erro ao verificar usuário: ', err);
            return res.status(500).json({error: 'Erro ao verificar os dados.'});
        }

        if (results.length > 0) {
            return res.status(400).json({error: 'Este e-mail ou apelido já está em uso.'});
        }

        const userQuery = 'INSERT INTO users (name, email, nickname, password) VALUES (?, ?, ?, ?)';

        db.query(userQuery, [name, email, nickname, password], (err, result) => {
            if(err){
                console.error('Erro ao salvar usuário no banco: ', err);
                return res.status(500).json({error: 'Erro ao realizar o cadastro.'}); 
            }

            const newUserId = result.insertId;
            const defaultCardQuery = 'INSERT INTO cards (user_id, language_id, word, word_meaning, word_translation) VALUES (?, 1, "Hello", "Saudação em inglês", "Olá")';

           /* db.query(defaultCardQuery, [newUserId], (cardErr, cardResult) => {
                if (cardErr) {
                    console.error('Erro ao criar o card padrão para o usuário:', cardErr);
                    return res.status(500).json({error: 'Usuário cadastrado, mas sem o card padrão.'});
                }*/
                res.status(201).json({message: 'Usuário cadastrado com sucesso!'});
            });
        });
    });
//});


app.get('/api/cards/:user_id', (req, res) => {
    const userId = req.params.user_id; 
    const query = 'SELECT * FROM cards WHERE user_id = ?';
    db.query(query, [userId], (err, results) => {
        if (err) return res.status(500).json({ error: 'Erro ao buscar' });
        res.json(results);
    });
});


app.post('/api/cards', (req, res) => {
    const {user_id, language_id, word, word_meaning, word_translation} = req.body;
    const query = 'INSERT INTO cards (user_id, language_id, word, word_meaning, word_translation) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [user_id, language_id, word, word_meaning, word_translation], (err, result) => {
        if(err) return res.status(500).json({error: 'Erro ao salvar'});
        res.status(201).json({message: 'Palavra salva'});
    });
});

app.delete('/api/cards/:id', (req, res) => {
    const cardId = req.params.id; 
    const query = 'DELETE FROM cards WHERE id = ?';
    
    db.query(query, [cardId], (err, result) => {
        if (err) return res.status(500).json({ error: 'Erro ao deletar card' });
        res.json({ message: 'Card deletado com sucesso da AWS!' });
    });
});

app.put('/api/cards/:id', (req, res) => {
    const cardId = req.params.id;
    const { word, word_meaning, word_translation } = req.body;
    
    const query = 'UPDATE cards SET word = ?, word_meaning = ?, word_translation = ? WHERE id = ?';
    
    db.query(query, [word, word_meaning, word_translation, cardId], (err, result) => {
        if (err) return res.status(500).json({ error: 'Erro ao atualizar card' });
        res.json({ message: 'Card atualizado com sucesso na AWS!' });
    });
});

app.get('/api/languages', (req, res) => {
    const query = 'SELECT * FROM languages'; 
    db.query(query, (err, results) => {
        if(err) return res.status(500).json({error: 'Erro ao buscar idiomas'}); 
        res.json(results); 

    });
});

app.post('/api/languages', (req, res) => {
    const { name, acronym } = req.body;
    
    if (!name || !acronym) {
        return res.status(400).json({ error: 'Preencha o nome e a sigla' });
    }

    const query = 'INSERT INTO languages (name, acronym) VALUES (?, ?)';
    db.query(query, [name, acronym], (err, result) => {
        if (err) return res.status(500).json({ error: 'Erro ao salvar idioma' });
        res.status(201).json({ message: 'Idioma adicionado!', id: result.insertId });
    });
});

app.delete('/api/languages/:id', (req, res) => {
    const langId = req.params.id;
    const query = 'DELETE FROM languages WHERE id = ?';
    
    db.query(query, [langId], (err, result) => {
        if (err) return res.status(500).json({ error: 'Erro ao deletar idioma' });
        res.json({ message: 'Idioma deletado com sucesso da AWS!' });
    });
});


app.put('/api/languages/:id', (req, res) => {
    const langId = req.params.id;
    const { name, acronym } = req.body;
    
    const query = 'UPDATE languages SET name = ?, acronym = ? WHERE id = ?';
    
    db.query(query, [name, acronym, langId], (err, result) => {
        if (err) return res.status(500).json({ error: 'Erro ao atualizar idioma' });
        res.json({ message: 'Idioma atualizado com sucesso na AWS!' });
    });
});


app.post('/api/verificar-email', (req, res) => {
    db.query('SELECT id FROM users WHERE email = ?', [req.body.email], (err, results) => {
        if (err || results.length === 0) return res.status(404).json({ error: 'E-mail não encontrado' });
        res.json({ id: results[0].id });
    });
});


app.put('/api/usuarios/:id/senha', (req, res) => {
    db.query('UPDATE users SET password = ? WHERE id = ?', [req.body.newPassword, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Erro ao atualizar' });
        res.json({ message: 'Senha atualizada!' });
    });
});



const PORT = 3000; 
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
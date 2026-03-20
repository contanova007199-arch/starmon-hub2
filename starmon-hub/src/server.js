require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');
const Player = require('./models/Player'); // Certifique-se que o arquivo Player.js existe

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Serve os arquivos da pasta 'public'
// O uso de path.join(__dirname, '../public') é essencial para funcionar no Render/Railway
app.use(express.static(path.join(__dirname, '../public')));

// Conexão com o Banco de Dados (MongoDB Atlas)
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
    .then(() => console.log("✅ Conectado com sucesso ao MongoDB Atlas"))
    .catch(err => {
        console.error("❌ Erro crítico de conexão ao banco de dados:");
        console.error(err);
    });

/**
 * ROTA DE REGISTRO (SIGNUP)
 * Cria usuário com E-mail, Senha e gera ID Único baseado no Planeta
 */
app.post('/api/auth/register', async (req, res) => {
    try {
        const { email, password, nick, planet } = req.body;

        // Validação básica
        if (!email || !password || !nick || !planet) {
            return res.status(400).json({ error: "Todos os campos são obrigatórios." });
        }

        // Verifica se o e-mail já existe
        const userExists = await Player.findOne({ email });
        if (userExists) {
            return res.status(400).json({ error: "Este e-mail já está em uso." });
        }

        // Lógica Sênior: Gerar ID Único (Ex: VUL-123456) e garantir que não existe no banco
        let uniqueId;
        let isUnique = false;
        
        while (!isUnique) {
            const randomDigits = Math.floor(100000 + Math.random() * 900000);
            uniqueId = `${planet.toUpperCase()}-${randomDigits}`;
            
            const idConflict = await Player.findOne({ uniqueId });
            if (!idConflict) isUnique = true;
        }

        // Cria o novo jogador
        const newPlayer = new Player({
            email,
            password, // Nota: Em um sistema real, use 'bcrypt' para fazer o hash da senha
            username: nick,
            uniqueId: uniqueId,
            origin: planet,
            credits: 500, // Saldo inicial
            diamonds: 0
        });

        await newPlayer.save();

        console.log(`🆕 Novo jogador registrado: ${uniqueId}`);
        res.status(201).json(newPlayer);

    } catch (error) {
        console.error("Erro no registro:", error);
        res.status(500).json({ error: "Erro interno ao processar o cadastro." });
    }
});

/**
 * ROTA DE LOGIN
 * Permite que o jogador entre novamente na conta
 */
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Player.findOne({ email, password });

        if (!user) {
            return res.status(401).json({ error: "E-mail ou senha incorretos." });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: "Erro ao tentar fazer login." });
    }
});

// Captura a porta do ambiente (Render/Railway) ou usa 3000 localmente
const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`
    -------------------------------------------
    🚀 STARMON ENGINE ONLINE
    📡 Porta: ${PORT}
    🏠 Local: http://localhost:${PORT}
    -------------------------------------------
    `);
});
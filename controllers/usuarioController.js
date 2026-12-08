const usuarioModel = require("../models/usuarioModel.js");

const cadastrar = async (req, res) => {
    try {
        const usuario = await usuarioModel.cadastrar(req.body);

        res.status(201).json(usuario);

    } catch (err) {
        res.status(500).json({ mensagem: err.message });
    }
};

const login = async (req, res) => {
    try {
        const usuario = await usuarioModel.login(req.body);

        if (usuario.length === 0) {
            return res.status(404).json({
                info: "E-mail ou Senha Incorretos"
            });
        }

        res.status(200).json(usuario[0]);

    } catch (err) {
        res.status(500).json({ mensagem: err.message });
    }
};

module.exports = {
    cadastrar,
    login
};

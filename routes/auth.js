const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const Usuario = require('../models/usuario');
const dotenv = require('dotenv');
dotenv.config();

const SECRET = process.env.SECRET;
router.post('/login', async (req, res) => {
    
    try {
        const { username, password } = req.body;
        const usuario = await Usuario.findOne({ where: { username } });
        if (!usuario) {
            res.status(404).json({"mensaje":"Usuario o Contraseña incorrecta."});
        }
        const passwordValid = await bcrypt.compare(password,usuario.password);
        if(!passwordValid){
            res.status(401).json({"mensaje":"Usuario o Contraseña incorrecta."});
        }
        const token =jwt.sign({id:usuario.id, username:usuario.username}, SECRET, {expiresIN:'5min'});
        res.json({token});
    } catch (error) {
        console.log("Error: ",error)
    }
});
router.post("/register",async (req, res) =>{
    try {
        const { username, password } = req.body;
        const usuario = await Usuario.findOne({ where: { username } });
        if (usuario) {
            res.status(400).json({"mensaje":"Usuario ya existe"});
        }
        const nuevoUsuario = await Usuario.create({ username, password});
        res.status(201).json({"mensaje":"Usuario creado exitosamente", "usuario": nuevoUsuario.username});
    } catch (error) {
        console.log("Error: "+error);
        res.status(500).json({"mensaje":"Error al crear usuario"});
    }
});
module.exports = router;
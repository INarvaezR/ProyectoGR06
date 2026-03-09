const Genero = require('../models/genero');

const { request, response } = require('express');

const getGeneros = async (req = request, res = response) => {
    try {
        const generos = await Genero.find();
        res.status(200).json(generos);
    } catch (error) {
        console.error("❌ Error al obtener los géneros:", error);
        res.status(500).json({ message: "Error al obtener los géneros" });
    }
};

const createGenero = async (req = request, res = response) => {
    try {
        const { nombre, descripcion } = req.body;

        const GeneroDB = await Genero.findOne({ nombre });
        if (GeneroDB) {
            return res.status(400).json({ message: `El género "${nombre}" ya existe` });
        }

        const nuevoGenero = new Genero({ nombre, descripcion });

        await nuevoGenero.save();
        res.status(201).json(nuevoGenero);

    } catch (error) {
        console.error("❌ Error al crear el género:", error);
        res.status(500).json({ message: "Error al crear el género" });
    }
};

module.exports = {
    getGeneros,
    createGenero
}
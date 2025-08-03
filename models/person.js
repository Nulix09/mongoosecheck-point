const mongoose = require('mongoose');

// Définition du schéma Person
const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true // Ce champ est obligatoire
    },
    age: Number,
    favoriteFoods: [String] // Tableau de chaînes de caractères
});

// Création du modèle basé sur le schéma
const Person = mongoose.model('Person', personSchema);

// Exporter le modèle pour l'utiliser ailleurs
module.exports = Person;
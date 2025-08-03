require('dotenv').config();
const mongoose = require('mongoose');

const {
    createSinglePerson,
    createManyPeople,
    findPeopleByName,
    findOneByFood,
    findPersonById,
    updateFavoriteFoods,
    updateAgeByName,
    deletePersonById,
    deleteManyMary,
    searchBurritoLovers
} = require('./controllers/personController');

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ Connecté à MongoDB Atlas !");

        

    })
    .catch(err => console.error("❌ Erreur de connexion :", err));
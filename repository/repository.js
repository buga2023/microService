const database = require('../config/database');
const { ObjectId } = require('mongodb');

async function getAllMovies(){
    const db = await database.connectToDataBase();
    return db.collection('movies').find().toArray();
}

// async function getMovieById(id) {
//     const db = await database.connectToDataBase();
//     if(!ObjectId.isValid(id)) return console.log('id invalido');
//     return db.collection('movies').findOne({ _id: new ObjectId(id) });
// }
async function getMovieById(id) {
    console.log("Tentando buscar o ID:", id);
    const db = await database.connectToDataBase();
    const movie = await db.collection('movies').findOne({ _id: new ObjectId(id) });
    console.log("Resultado do banco:", movie); // Se aparecer null aqui, o ID não existe na coleção 'movies' do banco 'test'
    return movie;
}

async function getMoviesPremieres() {
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);

    const db = await database.connectToDataBase();
    return db.collection('movies').find({ dataLancamento: { $gte: monthAgo } }).toArray();
}

module.exports = {
    getAllMovies,
    getMovieById,
    getMoviesPremieres
}
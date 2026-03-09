const { MongoMemoryServer } = require("mongodb-memory-server");
const repository = require('../repository/repository');
const database = require('../config/database');

let mongoServer;
let testMovieId = null;

beforeAll(async () => {

  mongoServer = await MongoMemoryServer.create();
  process.env.MONGO_CONNECTION = mongoServer.getUri();
  process.env.DATABASE = "movies-service-test";


  const db = await database.connectToDataBase();
  const result = await db.collection('movies').insertOne({
    titulo: "Test Movie",
    dataLancamento: new Date(),
    duracao: 120
  });
  testMovieId = result.insertedId;
});

afterAll(async () => {
  await database.disconnectToDataBase();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

test('getAllMovies', async () => {
  const movies = await repository.getAllMovies();
  expect(Array.isArray(movies)).toBeTruthy();
  expect(movies.length).toBeGreaterThan(0);
});

test('getMovieById', async () => {
  const movie = await repository.getMovieById(testMovieId);
  expect(movie).toBeTruthy();
  expect(movie._id).toEqual(testMovieId);
});

test('getMoviesPremieres', async () => {
  const movies = await repository.getMoviesPremieres();
  expect(Array.isArray(movies)).toBeTruthy();
  expect(movies.length).toBeGreaterThan(0);
});

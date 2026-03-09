const server = require('../server/server');
const request = require('supertest')
const movies = require('../repository/__mocks__/movies')
const repositoryMock = require('../repository/__mocks__/repository')
const { test, expect } = require('@jest/globals');

let app = null;

beforeAll(async () => {
    app = await server.start(movies, repositoryMock);
})
AfterAll(async () => {
    await server.stop();
})


test('GET /Movies', async () => {
    const response = await request(app).get('/movies');
    expect(response.status).toEqual(200);
    expect(Array.isArray(response.body)).toBeTruthy();
})
test('GET /Movies/:id', async () => {
    const testMovieId = '1';
    const response = await request(app).get(`/movies/${testMovieId}`);
    expect(response.status).toEqual(200);
    expect(response.body._id).toEqual(testMovieId);

})
test('GET /Movies/premieres', async () => {
    const response = await request(app).get('/movies/premieres');
    expect(response.status).toEqual(200);
    expect(Array.isArray(response.body)).toBeTruthy();
    expect(response.body.length).toBeTruthy();
})
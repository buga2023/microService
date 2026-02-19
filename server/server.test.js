const server = require('./server');
const request = require('supertest');
const { test, expect, jest } = require('@jest/globals');

const apiMock = jest.fn((app, repository) => true)

test('server Start', async () => {
    const app = await server.start(apiMock);
    expect(app).toBeTruthy();
});

test('server Stop', async () => {
    const app = await server.start(apiMock);
    expect(app).toBeTruthy();

});

test('Health Check', async () => {
    process.env.PORT = 3001;
    const app = await server.start(apiMock);
    const response = await request(app).get('/health');
    expect(response.status).toEqual(200);

});
const { MongoMemoryServer } = require("mongodb-memory-server");
const data = require("./database");

describe('Database Connection', () => {
  let mongoServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    process.env.MONGO_CONNECTION = mongoServer.getUri();
    process.env.DATABASE = "test_db";
  });

  afterAll(async () => {
    await data.disconnectToDataBase();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  it('should connect to the database', async () => {
    const connection = await data.connectToDataBase();
    expect(connection).toBeTruthy();
  });

  it('should disconnect from the database', async () => {
    const disconnection = await data.disconnectToDataBase();
    expect(disconnection).toBeTruthy();
  });
});

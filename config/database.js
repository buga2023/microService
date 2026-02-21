
const MongoClient = require("mongodb").MongoClient;

let client = null;

async function connectToDataBase() {
    if (!client) {
        client = new MongoClient(process.env.MONGO_CONNECTION);
    }
    await client.connect();
    return client.db(process.env.DATABASE);


}


async function disconnectToDataBase() {
    if (!client) return true;
    await client.close();
    client = null;
    return true;
}

module.exports = {
    connectToDataBase,
    disconnectToDataBase
}
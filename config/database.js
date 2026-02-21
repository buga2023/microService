
import { MongoClient } from "mongodb";

let client = null;

export async function connectToDataBase() {
    if (!client) {
        client = new MongoClient(process.env.MONGO_CONNECTION);
    }
    await client.connect();
    return client.db(process.env.DATABASE);


}


export async function disconnectToDataBase() {
    if (!client) return true;
    await client.close();
    client = null;
    return true;
}

export default {
    connectToDataBase,
    disconnectToDataBase
}
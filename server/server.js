const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");

let server = null;

async function start(api, repository) {
    const app = express();



    app.use(helmet());
    app.use(morgan("dev"));
    app.get('/health', (req, res) => {
        res.send(`The service ${process.env.MS_NAME} is running on port ${process.env.PORT || 3000}`)
    })

    api(app, repository);
    

    app.use((error, req, res, next) => {
        console.error(error);
        res.sendStatus(500);
    })
    server = app.listen(process.env.PORT || 3000, () => {
        console.log(`The service ${process.env.MS_NAME} is running on port ${process.env.PORT || 3000}`);
    })

    return server;
}

async function stop() {
    if (server) await server.close();
    server = null;
}

module.exports = { start, stop };
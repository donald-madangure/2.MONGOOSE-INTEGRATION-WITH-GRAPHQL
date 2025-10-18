require('dotenv').config();
const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');
const connectToDb = require('./database/db');

const typeDefs = require('./graphql/schema');
const resolvers = require('./graphql/resolvers');

async function startServer() {
    await connectToDb();
    const server = new ApolloServer({
        typeDefs,
        resolvers
    });

    const {url} = await startStandaloneServer(server, {
        listen: {port: process.env.PORT || 4000}
    });
    console.log(`Server is running at ${url}`); 

}

startServer();
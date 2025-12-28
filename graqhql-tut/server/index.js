const express = require("express");
const { ApolloServer, gql } = require("apollo-server-express");
const cors = require("cors");
const axios = require("axios");

async function startServer() {
  const typeDefs = gql`
    type Todo {
      id: ID!
      title: String!
      completed: Boolean
    }

    type Query {
      getTodos: [Todo]
      getAllUserTitles: [String]
      getuserId(id: ID!): title
    }
  `;

  const resolvers = {
    Query: {
      getTodos: async () =>
        (await axios.get("https://jsonplaceholder.typicode.com/todos")).data,
      getAllUserTitles: async () => {
        const todos = await axios.get(
          "https://jsonplaceholder.typicode.com/todos"
        );
        return todos.data.map(todo => todo.title);
      },
    },
  };

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  const app = express();
  app.use(cors());

  server.applyMiddleware({ app, path: "/graphql" });

  app.listen(4000, () => {
    console.log("🚀 Server running at http://localhost:4000/graphql");
  });
}

startServer();


import express from "express";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";

const app = express();

const users = [
  { id: "1", name: "Ayush", role: "Developer" },
  { id: "2", name: "Chandan", role: "Designer" }
];
const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    role: String!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    addUser(name: String!, role: String!): User
  }
`);
const rootValue = {
  users: () => users,

  user: ({ id }) => users.find((user) => user.id === id),

  addUser: ({ name, role }) => {
    const newUser = {
      id: String(users.length + 1),
      name,
      role
    };

    users.push(newUser);
    return newUser;
  }
};
app.all(
  "/graphql",
  createHandler({
    schema,
    rootValue: rootValue
  })
);

app.listen(8000, () => {
  console.log("GraphQL Server running at http://localhost:8000/graphql");
});

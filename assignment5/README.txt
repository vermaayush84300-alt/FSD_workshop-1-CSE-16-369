SETUP

1. Install dependencies:
   npm install

2. Copy .env.example to .env.

3. Edit .env and enter your MongoDB Atlas connection details:
   - MONGO_URI: your Atlas cluster URI (do not share it)
   - DB_NAME: the exact database name containing your data
   - COLLECTION_NAME: the exact collection name (default: users)
   - PORT: server port (default: 8000)

4. Ensure the Atlas database user has read/write access and your IP is allowed
   in Network Access.

5. Start:
   npm start

6. In Postman:
   Method: POST
   URL: http://localhost:8000/graphql
   Body: GraphQL

   Query all documents:
   query {
     users {
       id
       name
       role
     }
   }

   Query one document (use its MongoDB ObjectId):
   query {
     user(id: "PASTE_OBJECT_ID_HERE") {
       id
       name
       role
     }
   }

   Insert a document:
   mutation {
     addUser(name: "Rahul", role: "Developer") {
       id
       name
       role
     }
   }

IMPORTANT
- This project reads/writes the collection configured by COLLECTION_NAME.
- The GraphQL fields currently exposed are name and role. Your documents should
  contain those fields for them to appear in the response.
- If your CSV imported different column names, adjust the GraphQL schema and
  formatUser() mapping to match those actual column names.
- The uploaded .env file was intentionally not copied into this fixed archive.
  Create a fresh .env from .env.example. Rotate the previously exposed Atlas
  database password before using the new connection string.

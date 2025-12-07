# Node.js Backend Project

## Prerequisites

- Node.js (LTS recommended)
- `npm`.
- [`requestly`](https://app.requestly.io/api-client) an api client extension to test our `api endpoints`
- [`neon`](https://console.neon.tech/app/projects/winter-recipe-46034967/branches/br-soft-meadow-a1l9ksi4/tables) for `postgres` db.
- [`Prisma`](https://www.prisma.io/) as ORM

## Notes

- `Ctrl + Shift + V` to preview the output of readme file
- `npm i packageName --save-dev`
  Installs package as dev dependency<br>
  Used only during development, not needed in production.<br>
  ex. nodemon, test tunners<br>
- ORM(Object-Relational Mapping) - Facilitates the interaction between object-oriented programming languages and relational databases

## Basic Setup

- Initialize the project:

  ```bash
  npm init -y
  ```

- Install `Express`:

  ```bash
  npm install express
  ```

- Create a `src` folder on Root, and create `server.js` inside it
  `src/server.js`

- Basic `expressjs` code

  ```js
  const express = require("express");
  const app = express();
  const PORT = 5001;

  app.listen(PORT, () => {
    console.log("Server running on PORT: ", PORT);
  });

  app.get("/", (req, res) => {
    res.send("Hello");
  });
  ```

  Run the server directly with Node:

  ```bash
  node src/server.js
  ```

  But we will use `nodemon` for runing our server.

- Now import package using `import` intead of `require` we need to make a change in `package.json` file<br>
  Change the type from `commonjs` to `module`.

  ```bash
  "license": "ISC",
  "type": "module",
  "description": "",
  ```

- install nodemon (Auto restart the server whenever any changes happens in project)

  ```bash
  npm i nodemon
  ```

  ```bash
  npm i nodemon --save-dev
  ```

- Setup scripts in `package.json` for `nodemon`

  - `"dev": "nodemon src/server.js"`<br>
    Run any script in `scripts`

  ```bash
  npm run dev
  ```

- To meet the server (Base url)
  `http://localhost:5001/`

- Setup requestly api client extension

  - Create a `wokspace` named `Movie Watchlist Project`
  - Create `variable` for store base URL named `BaseURL`
  - Create new `collection` named `MovieWatchlistAPI`
  - Create `http` request under this collection
  - Give a name to the request<br>Put the `{{BaseURL}}` in the URL section and then `GO...`

- Install [`dotenv`](https://www.npmjs.com/package/dotenv)

  ```bash
  npm i dotenv
  ```

- In the `server.js`

  ```js
  // import & call config from dotenv
  import { config } from "dotenv";
  config();
  ```

- And in any place in the app

  ```js
  const value = process.env.ENV_VARIABLE_NAME;
  ```

# File Structure & Project Setup

## 1. Routes Setup

- `src/routes/movieRoutes.js`

  ```js
  // import express
  import express from "express";
  // create variable for routes, import from express
  const routes = express.Router();

  // ALl routes
  router.get("/movie-count", (req, res) => {
    res.json({ totalMovies: 10 });
  });

  export default router;
  ```

- in `src/server.js` import the route and call it

  ```js
  // Import Routes
  import movieRoutes from "./routes/movieRoutes.js";

  // API Routes
  app.use("/movies", movieRoutes);
  ```

## 2. Database Setup

- We are using `PostgreSQL` as
- [`neon`](https://console.neon.tech/app/projects/winter-recipe-46034967/branches/br-soft-meadow-a1l9ksi4/tables) for DB
- `prisma` for ORM

### Setup Prisma (ORM) and connect the DB

- Istall these packages

```js
 "dependencies": {
    "@prisma/adapter-pg": "7.0.0",
    "@prisma/client": "^7.0.0",
    "@prisma/config": "7.0.0",
    "pg": "^8.16.3"
 }
 "devDependencies": {
    "prisma": "7.0.0"
  }
```

- connect prisma with neon DB by seting up the neon DB link from Dashboard to .env file

- In the `.env` file add this

  ```bash
  DATABASE_URL='postgresql://neondb_owner.....'
  ```

- [`Configure prisma client`](https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/databases-connections) and [`DB Connection Management`](https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/databases-connections/connection-management)

  - Create the DB file `src/config/db.js`
  - 1. Create `instance` of `Prisma Client` and use it to across the application.

       ```js
       import "dotenv/config";
       import { PrismaClient } from "@prisma/client";
       import { PrismaPg } from "@prisma/adapter-pg";

       // Simple PrismaClient setup with optional adapter for Prisma v7
       const connectionString = process.env.DATABASE_URL || "";
       if (!connectionString) {
         console.warn("WARNING: DATABASE_URL not set in .env");
       }

       const adapter = new PrismaPg({ connectionString });

       const logOptions =
         process.env.NODE_ENV === "development"
           ? ["query", "error", "warn"]
           : ["error"];

       let prisma;

       if (process.env.NODE_ENV === "production") {
         prisma = new PrismaClient({ adapter, log: logOptions });
       } else {
         // Prevent creating multiple clients during hot-reloads in development
         if (!globalThis.__prisma) {
           globalThis.__prisma = new PrismaClient({ adapter, log: logOptions });
         }
         prisma = globalThis.__prisma;
       }
       ```

  - 2. Connect/Disconnect DB

       ```js
       // Connect
       await prisma.$connect();
       // Disconnect
       await prisma.$disconnect();
       ```

  - 3. Export them
  - 4. Import `connectDB` & `disconnectDB` in `server.js` file and call them
  - 5. Handle the connection issues in `server.js` file

       ```js
       // handle Unhandled promise rejections (e.g., DB connection error  )
       process.on("unhandledRejection", (err) => {
         console.error("Unhandled Rejection: ", err);
         server.close(async () => {
           await disconnectDB();
           process.exit(1);
         });
       });

       // handle Uncaught exceptions
       process.on("uncaughtException", async (err) => {
         console.error("Uncaught Exception: ", err);
         await disconnectDB();
         process.exit(1);
       });

       // Gracefull shutdown
       process.on("SIGTERM", async (error) => {
         console.log("SIGTERM received, shutting down gracefully");
         await disconnectDB();
         process.exit(0);
       });
       ```

### Create Database Tables (`migration`)

- In `schema.prisma` create `User` model and run

  ```bash
  npx prisma migrate dev --name add_users_table
  npx prisma generate
  ```

  it will create the table and migration files

- Pull the schema from DB to `prisma/schema.prisma` and then use generate (DB to Project)
  ```bash
  npx prisma db pull
  npx prisma generate
  ```

## 3. Start Building API's

### 1. Start with Authentication

- create route. `src/routes/authRoutes.js`
- create controller. `src/controllers/authController.js`
- create middleware. `src/middlewares/authMidddleware.js`

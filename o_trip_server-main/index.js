import app from "./app.js";
import { connectDatabase } from "./db/index.js";

// Database Connection
connectDatabase();

// Handling uscaught Exxceptions

process.on("uncaughtException", (err) => {
  console.log(`Error: ${err.message}`);
  console.log("Shutting down the server for handling uncaught exceptions");
});

// Create server

const server = app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});

// Unhandle promise rejection

process.on("unhandledRejection", (err) => {
  console.log(`Shutting down the server for :${err.message}`);
  console.log("Shutting down server for unhandle promis rejection");

  server.close(() => {
    process.exit(1);
  });
});

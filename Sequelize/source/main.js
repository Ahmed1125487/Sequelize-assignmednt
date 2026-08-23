import express from "express";
import cors from "cors";
import config from "./config.js";
import { initDatabase } from "./DB/connection.db.js";
import "./DB/model/index.js";
import { userController, postsController, commentsController } from "./modules/index.js";
import { globalErrorHandling } from "./middleware/index.js";

const app = express();
const port = config.PORT;

app.use(cors());
app.use(express.json());

app.all("/", (req, res) => res.status(200).send({ message: `Welcome to ${port} server ` }));

app.use("/users", userController);
app.use("/user", userController);
app.use("/posts", postsController);
app.use("/comments", commentsController);

app.all("/{*dummy}", (req, res) => res.status(404).send({ message: "Invalid application route" }));

app.use(globalErrorHandling);

await initDatabase();

app.listen(port, () => console.log(`listening on ${port}!`));
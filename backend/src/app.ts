/*******************************************************************************
 * Server Configuration
 ******************************************************************************/
import "express-async-errors";
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { envConfig } from "./config/env.config";

const app = express();

app.use(
  cors({
    origin: envConfig.clientUrl,
    credentials: true,
  }),
);
app.use(morgan("dev"));
app.use(cookieParser());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", envConfig.clientUrl);
  res.header("Access-Control-Allow-Credentials", "true");
  res.header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS, POST, PUT");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization",
  );
  next();
});

/*******************************************************************************
 * HandleRouting
 ******************************************************************************/
import router from "./router";

app.get("/", (_, res) => {
  res.send("Hey, the Superhyre server is up and running");
});

app.use("/api/v1", router);

/*******************************************************************************
 * Manage Unexpected Errors
 ******************************************************************************/
import { pageNotFound, errorHandler } from "./middlewares";

app.use(errorHandler);
app.use(pageNotFound);

/*******************************************************************************
 * Export App
 ******************************************************************************/
export { app };

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { envConfig } from "@/config/environment.config";
import { API_VERSION } from "@martpilot/constants";
// import mainRouter from "./routes";
import { errorHandlerMiddleware, notFoundMiddleware } from "./middlewares";
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: envConfig.clientUrls.customerPortal,
    credentials: true,
  }),
);
app.use(cookieParser());

// Routes
// app.use(`/api/${API_VERSION}`, mainRouter);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

export default app;

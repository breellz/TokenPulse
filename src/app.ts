import "dotenv/config";
import express, { Request, Response } from "express";
import { errorHandler } from "./utils/errorHandler";

export const main = async (): Promise<express.Application> => {
  try {
    const app: express.Application = express();
    app.use(express.json());
    app.use(express.json({ limit: '10mb' }));
    app.use(express.urlencoded({ limit: '10mb', extended: true }));


    // app.use("/api/v1", apiRouter);
    app.use("/", (req: Request, res: Response) => {
      res.status(200).send()
    });
    app.use(errorHandler)

    return app;
  } catch (error) {
    console.error(error);
    throw new Error("Unable to connect to database");
  }
}
import { IUser } from "../db.types";

declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}

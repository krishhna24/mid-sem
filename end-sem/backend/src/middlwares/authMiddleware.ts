import type { Request,Response,NextFunction} from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import ENV from "../utils/config";

interface AuthRequest extends Request {
  userId?: string;
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
try {
        const header = req.headers.authorization;
    if (!header) {
        return res.status(400).json({ message: "Authorization header missing" });
    }

    const token = header.split(" ")[1];

    if (!token) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid token format" });
    }
    if(typeof token === 'string'){
        return
    }
    const decoded = jwt.verify(token,ENV.JWT_SECRET) as JwtPayload;

    if(!decoded){
          return res.status(400).json({ success: false, message: "Unauthozied" });
    }

    req.userId = decoded.userId;
    next();
} catch (error) {

}
}

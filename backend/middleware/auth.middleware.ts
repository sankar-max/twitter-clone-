import type { Request, Response, NextFunction } from "express"

export const protectRoute = (req: Request, res: Response, next: NextFunction) => {
  if (!req.auth().isAuthenticated) {
    res.status(401).json({ message: "unAuthorized" })
  }
  next()
}

import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    console.log("in middle");
    console.log("from middleware");
    
  const token = req.headers.authorization?.split(" ")[1];
  console.log(token);
  

  if (!token) return res.status(401).json({ error: "No token" });

  try {
    const decoded = jwt.verify(token, "secretkey");
    req.userId = decoded.userId;
    next();
  } catch (error) {
    console.error("Error verifying token:", error);
    res.status(401).json({ error: "Invalid token" });
  }
};
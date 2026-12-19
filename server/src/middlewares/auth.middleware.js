import { verifyAccessToken } from "../utils/auth.utils.js";

export const authenticate = async(req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Unauthorized: No token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Invalid authorization header",
      });
    }

    const data = await verifyAccessToken({ token });

    req.user = data;
    //console.log(req.user)
    next();

  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Access token expired",
      });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Invalid access token",
      });
    }

    console.error("Authentication error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const authorize = (role) => {
  return (req,res,next)=>{
    const userRole = req.user?.role
    if (userRole !== role) {
      return res.status(403).json({ message: "Access denied" });
    }
    next()
  }
};
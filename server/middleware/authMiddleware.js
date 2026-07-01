import jwt from "jsonwebtoken";

const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "No token provided",
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Not authorized",
    });
  }
};

export default protect;
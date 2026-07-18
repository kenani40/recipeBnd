// src/shared/middleware/auth.middleware.js
import jwt from 'jsonwebtoken';

export const protect = async (req, res, next) => {
  try {
    let token;

    // 1. Check if the token exists in the HTTP Authorization headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    // 2. If no token, deny access
    if (!token) {
      return res.status(401).json({ message: 'Not authorized, login required' });
    }

    // 3. Verify the token using our JWT_SECRET
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Attach the user data (id and role) to the request object
    req.user = {
      id: decoded.id,
      role: decoded.role
    };

    // 5. Move to the next function (the controller)
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized, token invalid or expired' });
  }
};

/**
 * Middleware to restrict access to specific roles (e.g., ADMIN only for adding recipes)
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: `Role (${req.user.role}) is not allowed to access this resource` });
    }
    next();
  };
};
const { getUser } = require("../services/auth"); // Import function to decode/verify user from token

// Middleware to check if request has valid authentication
function checkForAuthentication(req, res, next) {
  const tokencookie = req.cookies?.token; // lowercase 'authorization'

  req.user = null; // Default to no user

  // If no header or header doesn't start with 'Bearer', skip authentication
  if (!tokencookie ) return next();

  const token = tokencookie; // Extract token from "Bearer <token>"
  const user = getUser(token); // Decode/verify token to get user data

  req.user = user; // Attach user data to request for later use
  return next(); // Move to the next middleware
}

// Middleware to restrict access based on role(s)
function restrictTo(roles = []) {
  return function (req, res, next) {
    if (!req.user) return res.redirect("/login"); // Redirect to login if not logged in

    if (!roles.includes(req.user.role)) return res.status(403).send("Unauthorized"); // Forbidden

    next(); // User has permission → go to next middleware
  };
}

module.exports = {
  checkForAuthentication,
  restrictTo
};

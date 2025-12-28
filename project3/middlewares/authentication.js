const { validatetoken } = require("../services/authenication");

function checkforAuthenticationCookie(cookieName) {
    return (req, res, next) => {
        const tokenCookieValue = req.cookies[cookieName];

        if (!tokenCookieValue) {
            return next();
        }

        try {
            const userPayload = validatetoken(tokenCookieValue);
            req.user = userPayload;
        } catch (error) {
            console.error("Invalid token:", error.message);
        }

        next();
    };
}

module.exports = {
    checkforAuthenticationCookie,   // ✅ exports as object
};

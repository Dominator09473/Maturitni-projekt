import jwt from "jsonwebtoken";
export function authMiddleware(req, res, next) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Nejste přihlášen." });
    }
    const token = header.split(" ")[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "supersecret");
        req.user = decoded;
        next();
    }
    catch (err) {
        return res.status(401).json({ message: "Neplatný nebo expirovaný token." });
    }
}
export function authMiddleware(req, res, next) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Nejste přihlášen." });
    }
    const token = header.split(" ")[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "supersecret");
        req.user = decoded;
        next();
    }
    catch (err) {
        return res.status(401).json({ message: "Neplatný nebo expirovaný token." });
    }
}

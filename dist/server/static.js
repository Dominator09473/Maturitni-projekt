import express from "express";
import path from "path";
export function serveStatic(app) {
    const publicPath = path.resolve(process.cwd(), "public");
    app.use(express.static(publicPath));
}

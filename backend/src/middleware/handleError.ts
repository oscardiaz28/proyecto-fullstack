import { Request, Response } from "express";

export const handleError = (err: any, req: Request, res: Response, next: any) => {
    console.log(err)
    res.status(err.status || 500).json({ error: err.message || 'Error interno' });
};
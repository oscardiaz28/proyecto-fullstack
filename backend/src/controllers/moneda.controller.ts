import { Request, Response } from "express"
import { prisma } from "../lib/prisma.js"

export const getMonedas = async ( req: Request, res: Response ) => {
    const monedas = await prisma.moneda.findMany()
    return res.status(200).json(monedas)
}
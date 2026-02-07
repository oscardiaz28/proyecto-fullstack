import { Request, Response } from "express"
import { prisma } from "../lib/prisma.js"

export const getBancos = async (req: Request, res: Response) => {
    const bancos = await prisma.banco.findMany()

    return res.status(200).json(bancos)

}
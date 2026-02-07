import { Request, Response } from "express";
import { procesarExcel } from "../lib/procesarExcel.js";
import { prisma } from "../lib/prisma.js";


export const loadExcel = async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "El archivo es requerido" })
        }
        await procesarExcel(req.file.buffer)

        return res.status(200).json({ message: "Carga realizada correctamente" })

    } catch (error) {
        return res.status(500).json({ message: "Ha ocurrido un error" })
    }

}

export const getAll = async (req: Request, res: Response) => {

    let page = parseInt(req.query.page as string) || 1
    let limit = parseInt(req.query.limit as string) || 10

    if (isNaN(page) || page < 1) page = 1
    if (isNaN(limit) || limit < 1) limit = 10

    const {
        bancoId,
        monedaId,
        fechaInicio,
        fechaFin
    } = req.query;

    const where: any = {};

    if (bancoId) where.bancoId = Number(bancoId);
    if (monedaId) where.monedaId = Number(monedaId);

    if (fechaInicio || fechaFin) {
        where.fecha = {};
        if (fechaInicio) where.fecha.gte = new Date(String(fechaInicio));
        if (fechaFin) where.fecha.lte = new Date(String(fechaFin));
    }

    try {
        const skip = (page - 1) * limit

        const [total, polizas] = await Promise.all([
            prisma.poliza.count( { where } ),
            prisma.poliza.findMany({
                where,
                skip,
                take: limit,
                orderBy: { fecha: "desc" },
                include: { banco: true, moneda: true, medioPago: true }
            })
        ])

        return res.status(200).json({
            polizas: polizas,
            data: {
                totalItems: total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        })

    } catch (error) {
        return res.status(500).json({ message: "Ha ocurrido un error" })
    }


}

export const getPolizaById = async (req: Request, res: Response) => {
    const id = Number(req.params.id)

    const poliza = await prisma.poliza.findUnique({
        where: { id },
        include: { banco: true, moneda: true, medioPago: true }
    })

    if (!poliza) {
        return res.status(400).json({ message: "Poliza no encontrada" })
    }

    return res.json(poliza)

}


export const updatePoliza = async (req: Request, res: Response) => {
    const id = Number(req.params.id)

    const poliza = await prisma.poliza.findUnique({ where: { id } })
    if (!poliza) {
        return res.status(400).json({ message: "Poliza no encontrada" })
    }

    if (req.body == null || Object.keys(req.body).length == 0) {
        return res.status(400).json({ message: "No has enviado datos para actualizar" })
    }

    const { numeroDocumento, numeroOperacion, importe, tipoCambio, equivalenteSoles } = req.body

    const updated = await prisma.poliza.update({
        where: { id },
        data: {
            numeroDocumento,
            numeroOperacion,
            importe,
            tipoCambio,
            equivalenteSoles
        }
    })
    res.status(200).json(updated)
}


export const deletePolizaById = async (req: Request, res: Response) => {
    const id = Number(req.params.id)

    const poliza = await prisma.poliza.findUnique({ where: { id } })

    if (!poliza) {
        return res.status(404).json({ message: 'Póliza no encontrada' });
    }

    await prisma.poliza.delete({ where: { id } })

    return res.status(200).json({ message: "Poliza eliminada correctamente" })

}
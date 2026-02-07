import express from 'express'
import { deletePolizaById, getAll, getPolizaById, loadExcel, updatePoliza } from '../controllers/poliza.controller.js'
import { upload } from '../middleware/upload.middleware.js'

export const polizaRoutes = express.Router()

polizaRoutes.post("/load", upload.single('file'), loadExcel)
polizaRoutes.get("/", getAll)
polizaRoutes.get("/:id", getPolizaById)
polizaRoutes.put("/:id", updatePoliza )
polizaRoutes.delete("/:id", deletePolizaById)
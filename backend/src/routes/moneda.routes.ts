import express from 'express'
import { getMonedas } from '../controllers/moneda.controller.js'

export const monedaRoutes = express.Router()

monedaRoutes.get("/", getMonedas)
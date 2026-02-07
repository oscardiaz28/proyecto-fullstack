import express from 'express'
import { getBancos } from '../controllers/banco.controller.js'

export const bancoRoutes = express.Router()

bancoRoutes.get("/", getBancos)
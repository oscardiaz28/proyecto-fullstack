import express from 'express'
import { env } from './config/env.js'
import morgan from 'morgan'
import cors from 'cors'
import { polizaRoutes } from './routes/poliza.routes.js'
import { notFound } from './middleware/notFound.js'
import { handleError } from './middleware/handleError.js'
import { bancoRoutes } from './routes/banco.routes.js'
import { monedaRoutes } from './routes/moneda.routes.js'

const app = express()
app.use(morgan('dev'))
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))


app.use("/api/polizas", polizaRoutes)
app.use("/api/bancos", bancoRoutes)
app.use("/api/monedas", monedaRoutes)
app.use(notFound)
app.use(handleError)


app.listen( env.PORT, () =>{
    console.log(`Server running at port ${env.PORT}`)
})
import * as XLSX from 'xlsx'
import { prisma } from './prisma.js'
import { Prisma } from '../../generated/prisma/client.js'

const round2 = (value: number) => {
  return Math.round(value * 100) / 100;
}

export const procesarExcel = async ( buffer: Buffer ) => {

    const workbook = XLSX.read(buffer, { type: 'buffer', cellDates: true })
    const firstSheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[firstSheetName]
    const rows : any[] = XLSX.utils.sheet_to_json(worksheet, { range: 2, defval: null  })

    for( const row of rows ){

        if (!row.BANCO || !row.MONEDA || !row.MEDIO) {
            console.warn('Fila inválida:', row);
            continue;
        }

        const banco = await prisma.banco.upsert({
            where: { nombre: row.BANCO },
            update: {},
            create: { nombre: row.BANCO }  
        })

        const moneda = await prisma.moneda.upsert({
            where: { nombre: row.MONEDA },
            update: {},
            create: { nombre: row.MONEDA }  
        })

        const medioPago = await prisma.medioPago.upsert({
            where: { nombre: row.MEDIO },
            update: {},
            create: { nombre: row.MEDIO }
        })

        await prisma.poliza.create({
            data: {
                numeroDocumento: String(row['N° DOCUMENTO']),
                cuota: String(row.CUOTA),
                empresa: row['EMPRESA QUE PAGA'],
                numeroOperacion: row['# OP.'] ? String(row['# OP.']) : null ,
                fecha: new Date(row.FECHA),
                importe: new Prisma.Decimal(row.IMPORTE),
                tipoCambio: new Prisma.Decimal(row['T.C.']),
                equivalenteSoles: new Prisma.Decimal( round2(row['EQUIV. SOLES']) ),

                bancoId: banco.id,
                monedaId: moneda.id,
                medioPagoId: medioPago.id
            }
        })
    }
    return rows;

}
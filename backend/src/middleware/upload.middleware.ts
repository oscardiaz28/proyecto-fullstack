import multer from 'multer'

export const upload = multer({
    storage: multer.memoryStorage(),
    fileFilter: (_req, file, cb) => {
        if( !file.originalname.endsWith(".xlsx") ){
            cb(new Error("Archivo no permitido"))
        }
        cb(null, true)
    }
})


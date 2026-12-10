import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import { dirname } from 'path'
import { fileURLToPath } from 'url'
import '../database/db.js'

class Server {
    constructor(){
        //se definen las propiedades del objeto
        this.app = express()
        this.port = process.env.PORT ||3000
        this.middlewares()
    }
    middlewares (){
    //se definen los métodos del objeto
    
        this.app.use(cors()) //configurar cors para permitir la configuración de distintos dominios
        this.app.use(morgan('dev')) //muestra por terminal información de la comunicación HTTP
        this.app.use(express.json()) //podemos leer los datos en formato JSON que llegan en el BODY del request
        //configurar un archvo estático
        const __dirname = dirname(fileURLToPath(import.meta.url))
        // console.log(__dirname + "/../../public")
        this.app.use(express.static(__dirname + "/../../public"))
    }

    listen(){
        this.app.listen(this.port, () => {
            console.info(`Servidor activo en http://localhost:${this.port} `)
        })
    }
}

export default Server
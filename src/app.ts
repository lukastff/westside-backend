import express from "express"
import cors from "cors"

const app = express()
app.use(cors())
app.use(express.json())

import { errorHandling } from "@/middlewares/errorHandling";
import { AppError} from "@/utils/AppError";
import { z } from "zod"

app.get("/", (req, res) => {
    // throw new AppError("Error")
    const bodySchema = z.object({
        age: z.number().min(20),
    })

    const { age } = bodySchema.parse(req.body)

    res.send("Hello World!")
})

app.use(errorHandling)

export { app }
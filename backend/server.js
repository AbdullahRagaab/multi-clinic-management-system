import express from "express"
import cors from 'cors'
import 'dotenv/config'
import connectDB from "./config/mongodb.js"
import connectCloudinary from "./config/cloudinary.js"
import userRouter from "./routes/userRoute.js"
import doctorRouter from "./routes/doctorRoute.js"
import adminRouter from "./routes/adminRoute.js"
import staffRouter from "./routes/staffRoute.js"
import appointmentRequestRouter from "./routes/appointmentRequestRoute.js"
import visitRouter from "./routes/visitRoute.js"
import patientMedicalProfileRouter from "./routes/patientMedicalProfileRoute.js"
import branchRouter from "./routes/branchRoute.js"

// app config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

// middlewares
app.use(express.json())
app.use(cors())

// api endpoints
app.use("/api/user", userRouter)
app.use("/api/admin", adminRouter)
app.use("/api/doctor", doctorRouter)
app.use("/api/staff", staffRouter)
app.use("/api/appointment-request", appointmentRequestRouter)
app.use("/api/visit", visitRouter)
app.use("/api/medical-profile", patientMedicalProfileRouter)
app.use("/api/branch", branchRouter)

app.get("/", (req, res) => {
  res.send("API Working")
});

app.listen(port, () => console.log(`Server started on PORT:${port}`))
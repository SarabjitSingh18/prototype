
import express from "express"
import intershipRoutes from "./routes/intershipRoutes.js"
import "dotenv/config"
import cors from "cors"
const app = express()

app.use(cors({origin:"*",credentials:true}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/api/v1/internship",intershipRoutes)



const startServer = async () => {
  try {
    
    if (process.env.NODE_ENV !== "production") {
      app.listen(process.env.PORT, () => {
        console.log("Server has started on the port and runninh:", process.env.PORT);
      });
    }
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1); // Exit the process with a failure code
  }
};

startServer()

export default app
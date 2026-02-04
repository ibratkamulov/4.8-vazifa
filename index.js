const express=require("express")
const cors=require("cors")
const authRouter=require("./router/auth.routes")
const productRouter = require("./router/product.routes")
const superAdminRouter = require("./router/superAdmin.routes")
require("dotenv").config()

const app=express()
const PORT=process.env.PORT || 3000
app.use(cors())
app.use(express.json())

//router
app.use(authRouter)
app.use(productRouter)
app.use(superAdminRouter)

app.listen(PORT, ()=>{
    console.log("server ishladi: "+PORT);
})

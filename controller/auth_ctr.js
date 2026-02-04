//////////////////AUTHARIZATION REGISTER LOGIN/////////////////////////////
const { read_file, write_file } = require("../fs/dataTransformer");
const bcrypt=require("bcryptjs")
const uuid=require("uuid")
const jwt=require("jsonwebtoken")

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body
        if(!username && !email && !password){
            return res.status(401).json({
                msg:"username, email, password are required!"
            })
        }
        const fileData = read_file("users.json")

      const   foundedEmail=fileData.find((item)=> item.email===email)

      if(foundedEmail){
        return res.status(401).json({
            msg:"email already exists!"
        })
      }

      const   foundedUsername=fileData.find((item)=> item.username===username)

      if(foundedUsername){
        return res.status(401).json({
            msg:"username already exists!"
        })
      }

      const hashPassword = await bcrypt.hash(password, 8);
      fileData.push({
        id: uuid.v4(),
        username,
        email,
        role:"user",
        password:hashPassword
      })
       write_file("users.json", fileData)
       res.status(201).json({
        msg:"registered"
       })
    } catch (error) {
        console.log(error);
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if(!email && !password){
            return res.status(401).json({
                msg:"email and password are require!"
            })
        }

        const fileData = read_file("users.json")

        const foundedUser=fileData.find((item)=> item.email===email)
        if(!foundedUser){
            return res.status(404).json({
                msg:"user not found!"
            })
        }

        const decode=await bcrypt.compare(password, foundedUser.password)
       if (decode) {
        const payload={id: foundedUser.id, email:foundedUser.email, role:foundedUser.role}
        const token= jwt.sign(payload, process.env.SEKRET_KEY, {expiresIn: "1d"})
        return res.status(200).json({
            msg:"success",
            token
        })
       }else{
            return res.status(401).json({
                msg:"invalid password!"
            })
       }
    } catch (error) {
        console.log(error);
    } 
}

module.exports = {
    register,
    login
}
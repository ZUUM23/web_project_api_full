const user = require("../controllers/user")
const  dotenv = require( 'dotenv')
const jwt = require( 'jsonwebtoken')

dotenv.config()
const auth =(async(req, res, next) => {
 
     try {
        const authorization = req.headers.authorization
        const token = authorization.replace('Bearer ', '')
        if(!token){
            return res.status(403).json({ message: 'Autorización requerida' })
        }
        const payload = await jwt.verify(token, process.env.JWT_SECRET)
           req.user = payload
          payload
     } catch (error) {
         return res.status(403).json({message:"lo siento intenta nuevamente"})
     }
  next();
});
module.exports = auth;
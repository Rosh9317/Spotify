const jwt = require ('jsonwebtoken')

async function authArtist(req,res,next){
   const token = req.cookies.token;

   if (!token){
    return res.status(401).json({message:'unautorized'})
   }

   try{
    const decoded =jwt.verify(token,process.env.JWT_SECRET)

    if(decoded.role !== 'artist'){
        return res.status(401).json({message:"user is not an artist"})
    }
    req.user= decoded
    next()
   }
   catch(err){
    console.log(err)
    return res.status(401).json({err})
   }
}

module.exports={authArtist}
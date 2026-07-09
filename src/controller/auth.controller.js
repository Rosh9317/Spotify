const UserModel = require('../model/model');
const jwt = require('jsonwebtoken');
const bcrypt= require('bcryptjs')

async function register(req, res) {
    try {
        const { username, email, password, role='user' } = req.body;   
        const existingUser = await UserModel.findOne({
                $or: [{ email }, { username }]
        });
        if (existingUser) {
            return res.status(400).json({ message: 'Email or username already exists' });
        }
        const hash=await bcrypt.hash(password,10)
        const newUser = new UserModel({ username, email, password:hash, role });
        await newUser.save();
        const token = jwt.sign({ userId: newUser._id, role: newUser.role }, process.env.JWT_SECRET,);
        res.cookie ("token",token)

        res.status(201).json({ message: 'User registered successfully', user:{
            id: newUser._id,
            username: newUser.username,
            email : newUser.email,
            role: newUser.role
        } });
    } catch (error) {
        res.status(500).json({ message: 'Registration failed', error: error.message });
    }    
}

async function login(req, res) {

   const { username, email, password } = req.body;

   const user = await UserModel.findOne({
      $or: [
         { username },
         { email }
      ]
   });

   if (!user) {
      return res.status(401).json({
         message: "invalid credential"
      });
   }

   const ispasswordvalid = await bcrypt.compare(
      password,
      user.password
   );

   if (!ispasswordvalid) {
      return res.status(401).json({
         message: "invalid credential"
      });
   }

   const token = jwt.sign(
      {
         userId: user._id,
         role: user.role
      },
      process.env.JWT_SECRET
   );

   res.cookie("token", token);
  
   res.status(200).json({
      message: "Login successful",
      user: {
         id: user._id,
         username: user.username,
         email: user.email,
         role: user.role
      }
   });
   console.log(user)
}
 
module.exports={register,login}
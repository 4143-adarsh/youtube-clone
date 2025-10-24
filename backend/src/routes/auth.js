import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import User from '../models/User.js';
dotenv.config();

const router = express.Router();

router.post('/register', async (req,res)=>{
  try{
    const {username,email,password,avatar} = req.body;
    if(!username || !email || !password) return res.status(400).json({message:'All fields required'});
    const existing = await User.findOne({$or:[{email},{username}]});
    if(existing) return res.status(400).json({message:'User exists'});
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const user = new User({username,email,password:hash,avatar});
    await user.save();
    return res.status(201).json({message:'User created'});
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'})}
});

router.post('/login', async (req,res)=>{
  try{
    const {email,password} = req.body;
    if(!email || !password) return res.status(400).json({message:'All fields required'});
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({message:'Invalid credentials'});
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({message:'Invalid credentials'});
    const payload = {id:user._id, username:user.username, email:user.email};
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'supersecretkey', {expiresIn:'7d'});
    return res.json({token, user:payload});
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'})}
});

export default router;

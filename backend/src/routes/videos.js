import express from 'express';
import Video from '../models/Video.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Create video
router.post('/', verifyToken, async (req,res)=>{
  try{
    const data = req.body;
    const video = new Video(data);
    await video.save();
    res.status(201).json(video);
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

// Get all videos (search / filter)
router.get('/', async (req,res)=>{
  try{
    const {search,category} = req.query;
    const q = {};
    if(search) q.title = {$regex: search, $options: 'i'};
    if(category) q.category = category;
    const videos = await Video.find(q).sort({createdAt:-1});
    res.json(videos);
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

router.get('/:id', async (req,res)=>{
  try{
    const video = await Video.findById(req.params.id);
    if(!video) return res.status(404).json({message:'Not found'});
    res.json(video);
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

router.put('/:id', verifyToken, async (req,res)=>{
  try{
    const video = await Video.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.json(video);
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

router.delete('/:id', verifyToken, async (req,res)=>{
  try{
    await Video.findByIdAndDelete(req.params.id);
    res.json({message:'Deleted'});
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

export default router;

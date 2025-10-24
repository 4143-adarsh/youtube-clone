import express from 'express';
import Channel from '../models/Channel.js';
import Video from '../models/Video.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/', verifyToken, async (req,res)=>{
  try{
    const data = req.body;
    data.owner = req.user.id;
    const channel = new Channel(data);
    await channel.save();
    res.status(201).json(channel);
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

router.get('/:id', async (req,res)=>{
  try{
    const channel = await Channel.findById(req.params.id).populate('videos');
    if(!channel) return res.status(404).json({message:'Not found'});
    res.json(channel);
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

// Fetch channel videos
router.get('/:id/videos', async (req,res)=>{
  try{
    const videos = await Video.find({channelId: req.params.id});
    res.json(videos);
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

export default router;

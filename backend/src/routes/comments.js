import express from 'express';
import Comment from '../models/Comment.js';
import { verifyToken } from '../middleware/auth.js';
import Video from '../models/Video.js';

const router = express.Router();

router.post('/', verifyToken, async (req,res)=>{
  try{
    const {videoId, text} = req.body;
    const comment = new Comment({userId: req.user.id, videoId, text});
    await comment.save();
    // push to video
    await Video.findByIdAndUpdate(videoId, {$push: {comments: comment._id}});
    res.status(201).json(comment);
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

router.get('/video/:videoId', async (req,res)=>{
  try{
    const comments = await Comment.find({videoId: req.params.videoId}).populate('userId','username avatar');
    res.json(comments);
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

router.put('/:id', verifyToken, async (req,res)=>{
  try{
    const comment = await Comment.findById(req.params.id);
    if(!comment) return res.status(404).json({message:'Not found'});
    if(comment.userId.toString() !== req.user.id) return res.status(403).json({message:'Forbidden'});
    comment.text = req.body.text;
    await comment.save();
    res.json(comment);
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

router.delete('/:id', verifyToken, async (req,res)=>{
  try{
    const comment = await Comment.findById(req.params.id);
    if(!comment) return res.status(404).json({message:'Not found'});
    if(comment.userId.toString() !== req.user.id) return res.status(403).json({message:'Forbidden'});
    await comment.remove();
    res.json({message:'Deleted'});
  }catch(err){console.error(err); res.status(500).json({message:'Server error'})}
});

export default router;

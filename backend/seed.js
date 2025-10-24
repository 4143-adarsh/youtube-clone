/*
Run with: node seed.js (after installing deps)
This script connects to MONGO_URI and seeds one user, channel, and a sample video.
*/
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Channel from './src/models/Channel.js';
import Video from './src/models/Video.js';
import bcrypt from 'bcryptjs';

dotenv.config();
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/youtube_clone';

async function seed(){
  await mongoose.connect(MONGO);
  await User.deleteMany({});
  await Channel.deleteMany({});
  await Video.deleteMany({});

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash('password123', salt);
  const user = await User.create({username:'JohnDoe', email:'john@example.com', password:hash, avatar:''});
  const channel = await Channel.create({channelName:'Code with John', owner:user._id, description:'Coding tutorials', subscribers:5200});
  const video = await Video.create({
    title:'Learn React in 30 Minutes',
    description:'A quick tutorial to get started with React.',
    thumbnailUrl:'https://example.com/thumbnails/react30min.png',
    videoUrl:'https://example.com/videos/react30min.mp4',
    channelId: channel._id,
    uploader: user._id,
    views:15200,
    likes:1023,
    dislikes:45,
    uploadDate: new Date('2024-09-20'),
    category: 'Education'
  });
  channel.videos.push(video._id);
  await channel.save();
  console.log('Seeded');
  process.exit(0);
}

seed().catch(console.error);

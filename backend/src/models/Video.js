import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema({
  title: String,
  description: String,
  thumbnailUrl: String,
  videoUrl: String,
  channelId: {type: mongoose.Schema.Types.ObjectId, ref: 'Channel'},
  uploader: {type: mongoose.Schema.Types.ObjectId, ref: 'User'},
  views: {type: Number, default: 0},
  likes: {type: Number, default: 0},
  dislikes: {type: Number, default: 0},
  category: String,
  uploadDate: Date,
  comments: [{type: mongoose.Schema.Types.ObjectId, ref: 'Comment'}]
},{timestamps:true});

export default mongoose.model('Video', videoSchema);

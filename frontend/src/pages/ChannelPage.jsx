import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';
export default function ChannelPage(){
  const {id} = useParams();
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [form, setForm] = useState({});

  async function load(){
    const r = await API.get('/channels/'+id);
    setChannel(r.data);
    const v = await API.get(`/channels/${id}/videos`);
    setVideos(v.data);
  }

  useEffect(()=>{ load(); }, [id]);

  async function createVideo(e){
    e.preventDefault();
    const token = localStorage.getItem('token');
    if(!token) return alert('Please login');
    try{
      await API.post('/videos', {...form, channelId:id, uploader: null}, {headers:{Authorization:`Bearer ${token}`}});
      setForm({});
      load();
    }catch(err){ alert('Error') }
  }

  return (<div>
    {channel && <div>
      <h2>{channel.channelName}</h2>
      <p>{channel.description}</p>
      <h3>Videos</h3>
      <div className="grid">
        {videos.map(v=> <div key={v._id} className="card"><a href={'/video/'+v._id}>{v.title}</a></div>)}
      </div>
      <h3>Add Video</h3>
      <form onSubmit={createVideo}>
        <input placeholder="Title" onChange={e=>setForm({...form,title:e.target.value})} required/>
        <input placeholder="Video URL" onChange={e=>setForm({...form,videoUrl:e.target.value})} required/>
        <input placeholder="Thumbnail URL" onChange={e=>setForm({...form,thumbnailUrl:e.target.value})}/>
        <button type="submit">Create</button>
      </form>
    </div>}
  </div>);
}

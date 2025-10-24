import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';

export default function VideoPage(){
  const {id} = useParams();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');

  async function load(){
    const res = await API.get('/videos/'+id);
    setVideo(res.data);
    const c = await API.get('/comments/video/'+id);
    setComments(c.data);
  }

  useEffect(()=>{ load(); }, [id]);

  async function postComment(){
    const token = localStorage.getItem('token');
    if(!token) return alert('Please login');
    try{
      await API.post('/comments', {videoId:id, text}, {headers:{Authorization:`Bearer ${token}`}});
      setText('');
      load();
    }catch(err){ alert('Error posting') }
  }

  async function like(){
    // simple like increment locally via API update
    const token = localStorage.getItem('token');
    try{
      await API.put('/videos/'+id, {likes: (video.likes||0)+1}, {headers:{Authorization:`Bearer ${token}`}});
      load();
    }catch(err){ alert('Error') }
  }

  if(!video) return <div>Loading...</div>;
  return (<div className="video-page">
    <h2>{video.title}</h2>
    <div className="player">
      <video controls src={video.videoUrl || ''} poster={video.thumbnailUrl} width="720" />
    </div>
    <div>
      <button onClick={like}>Like ({video.likes||0})</button>
      <button onClick={async ()=>{ const token = localStorage.getItem('token'); try{ await API.put('/videos/'+id, {dislikes:(video.dislikes||0)+1},{headers:{Authorization:`Bearer ${token}`}}); load(); }catch(e){alert('Error')} }}>Dislike ({video.dislikes||0})</button>
    </div>
    <section className="comments">
      <h3>Comments</h3>
      <div className="add-comment">
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Add a comment"></textarea>
        <button onClick={postComment}>Post</button>
      </div>
      {comments.map(c=> <div key={c._id} className="comment"><strong>{c.userId?.username || 'User'}</strong><p>{c.text}</p></div>)}
    </section>
  </div>);
}

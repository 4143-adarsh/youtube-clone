import React, {useEffect, useState} from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

export default function Home(){
  const [videos, setVideos] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const filters = ['All','Education','Music','Gaming','News','Comedy','Sports'];

  useEffect(()=> { fetchVideos(); }, [search, category]);

  async function fetchVideos(){
    const q = new URLSearchParams();
    if(search) q.set('search', search);
    if(category && category!=='All') q.set('category', category);
    const res = await API.get('/videos?' + q.toString());
    setVideos(res.data);
  }

  return (<div className="container">
    <header className="header">
      <h1>YouTube Clone</h1>
      <div>
        <input placeholder="Search videos..." value={search} onChange={e=>setSearch(e.target.value)} />
        <Link to="/auth"><button>Sign In</button></Link>
      </div>
    </header>

    <nav className="filters">
      {filters.map(f=> <button key={f} onClick={()=>setCategory(f)} className={category===f?'active':''}>{f}</button>)}
    </nav>

    <main className="grid">
      {videos.map(v=>(
        <div key={v._id} className="card">
          <Link to={'/video/'+v._id}>
            <img src={v.thumbnailUrl || 'https://via.placeholder.com/320x180'} alt={v.title}/>
            <h3>{v.title}</h3>
            <p>{v.views} views</p>
          </Link>
        </div>
      ))}
    </main>
  </div>);
}

import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import VideoPage from './pages/VideoPage';
import AuthPage from './pages/AuthPage';
import ChannelPage from './pages/ChannelPage';
import './styles.css';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/auth' element={<AuthPage/>}/>
        <Route path='/video/:id' element={<VideoPage/>}/>
        <Route path='/channel/:id' element={<ChannelPage/>}/>
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);

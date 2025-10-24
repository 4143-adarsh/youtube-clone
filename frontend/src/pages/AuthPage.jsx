import React, {useState} from 'react';
import API, { setToken } from '../api';
import { useNavigate } from 'react-router-dom';

export default function AuthPage(){
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({});
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      if(isLogin){
        const res = await API.post('/auth/login', form);
        setToken(res.data.token);
        localStorage.setItem('token', res.data.token);
        nav('/');
      } else {
        await API.post('/auth/register', form);
        setIsLogin(true);
        alert('Registered! Please log in.');
      }
    }catch(err){ alert(err.response?.data?.message || 'Error') }
  }

  return (<div className="auth">
    <h2>{isLogin ? 'Sign In' : 'Register'}</h2>
    <form onSubmit={submit}>
      {!isLogin && <input placeholder="Username" onChange={e=>setForm({...form, username:e.target.value})} required/>}
      <input placeholder="Email" onChange={e=>setForm({...form, email:e.target.value})} required/>
      <input placeholder="Password" type="password" onChange={e=>setForm({...form, password:e.target.value})} required/>
      <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
    </form>
    <button onClick={()=>setIsLogin(!isLogin)}>{isLogin ? 'Create account' : 'Have an account? Sign in'}</button>
  </div>);
}

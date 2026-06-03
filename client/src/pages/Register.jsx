import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try { await register(form.name, form.email, form.password); navigate('/'); }
    catch (err) { setError(err.response?.data?.message || err.message || 'Registration failed'); }
  };
  return <main className="auth-page"><form className="auth-card" onSubmit={submit}><h1>Create Account</h1><p>Join the community platform.</p>{error && <div className="error">{error}</div>}<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name"/><input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email"/><input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password"/><button>Register</button><small>Already registered? <Link to="/login">Login</Link></small></form></main>;
}

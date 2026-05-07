import { useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const Login = () => {
  const { role } = useParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/api/applications/login", { email, password });
      localStorage.setItem('user', JSON.stringify(res.data));
      res.data.role === 'ADMIN' ? navigate('/admin-db') : navigate('/student-db');
    } catch (err) { alert("Invalid Credentials"); }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleLogin} className="auth-form">
        <h2>{role?.toUpperCase()} Login</h2>
        <input type="email" className="form-input" placeholder="Email" onChange={e => setEmail(e.target.value)} required />
        <input type="password" className="form-input" placeholder="Password" onChange={e => setPassword(e.target.value)} required />
        <button type="submit" className="main-btn">Login</button>
      </form>
    </div>
  );
};
export default Login;
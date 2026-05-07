import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'STUDENT', status: 'PENDING' });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/applications/register", formData);
      alert("Registration Successful!");
      navigate('/login/student');
    } catch (err) { alert("Registration Failed"); }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleRegister} className="auth-form">
        <h2>Create Account</h2>
        <input type="text" className="form-input" placeholder="Full Name" onChange={e => setFormData({...formData, name: e.target.value})} required />
        <input type="email" className="form-input" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} required />
        <input type="password" className="form-input" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} required />
        <button type="submit" className="main-btn">Sign Up</button>
      </form>
    </div>
  );
};
export default Register;
import { useState } from 'react';
import API from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import './Register.css'; // reuse same styling

function Login() {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      return alert("All fields are required");
    }

    try {
      console.log("Sending login data:", form);

      const res = await API.post('/auth/login', form);

      console.log("Login response:", res.data);

      // ✅ Store token FIRST
      if (res.data && res.data.token) {
        localStorage.setItem("token", res.data.token);
      } else {
        alert("Token not received from server");
        return;
      }

      alert("Login successful");

      // ✅ Navigate AFTER storing token
      setTimeout(() => {
        navigate('/dashboard');
      }, 100);

    } catch (err) {
      console.error(err.response || err);
      alert(err.response?.data?.msg || "Invalid credentials");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Welcome Back</h2>

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button onClick={handleLogin}>Login</button>

        <p>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
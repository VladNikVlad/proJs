import { useState } from 'react';
import { Link } from 'react-router-dom';
import './style.css'

export const Form = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ email, password });

    
    const data = { email, password };

    try {
      const res = await fetch('api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Failed to save');

      const result = await res.json();
      console.log('Saved:', result);

      setEmail('');
      setPassword('');
    } catch (err) {
      console.error(err);
    }

    };

    return (
        <form onSubmit={handleSubmit}>
            <h1>Create An Account</h1>
            <p>Create an account to enjoy all the services<br /> without any ads for free!</p>
            <div className="input-block"> 
                <input 
                    className="form-input" 
                    type="email" 
                    placeholder="Email Address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div className="input-block"> 
                <input 
                    className="form-input" 
                    type="password" 
                    placeholder="Password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>
            <button className="submit-form" type="submit">Create Account</button>
            <p className="footer-text">Already Have An Account? <Link to="/login">Sign In</Link></p>
        </form>
    );
}
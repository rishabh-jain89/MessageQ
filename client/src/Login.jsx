import React, {useState, useEffect} from 'react';
import {useNavigate, Link} from 'react-router-dom';
import axios from "axios";
export default function Login() {
    const [userEmail, setEmail]  = useState('');
    const [userPassword, setPassword] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        const jwtToken = localStorage.getItem("jwtToken");
        if(jwtToken){
            navigate("/chat");
        }
    }, [navigate]);
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("/users/login", {
                userEmail,
                userPassword
            });
            console.log("Response:"+response.data);
            localStorage.setItem("jwtToken", response.data.jwtToken);
            localStorage.setItem("user", JSON.stringify(response.data));
            navigate('/chat');
        }
        catch(e) {
            console.log("Error:"+e.message);
        }
    }
    return (
        <div>
        <form onSubmit={handleLogin}>
            <label htmlFor="userEmail">Email:</label>
            <input
                type="email"
                id="userEmail"
                onChange={(e) => {
                    setEmail(e.target.value);
                }}
                value={userEmail}
            />
            <label htmlFor="userPassword">Password:</label>
            <input
                type="password"
                id="userPassword"
                onChange={(e) => {
                    setPassword(e.target.value);
                }}
                value={userPassword}
            />
            <button type="submit">Log In</button>
        </form>
        <Link to="/register">Create a New Account</Link>
        </div>
    );
}

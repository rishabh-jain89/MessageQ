import React, {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import axios from "axios";

export default function Register() {
    const navigate = useNavigate();
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [userPassword, setUserPassword] = useState('');
    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/users/register', {
                userName,
                userEmail,
                userPassword
            });
            console.log("Response:"+response.data);
            navigate('/login');
        }
        catch (e) {
            console.log("Error:"+e.message);
        }
    }
    return (
        <div>
        <form onSubmit={handleRegister}>
            <label htmlFor="userName">User Name:</label>
            <input
                type="text"
                id="userName"
                onChange={(e) => {
                    setUserName(e.target.value);
                }}
                value={userName}
            />
            <label htmlFor="userEmail">Email:</label>
            <input
                type="email"
                id="userEmail"
                onChange={(e) => {
                    setUserEmail(e.target.value);
                }}
                value={userEmail}
            />
            <label htmlFor="userPassword">Password:</label>
            <input
                type="password"
                id="userPassword"
                onChange={(e) => {
                    setUserPassword(e.target.value);
                }}
                value={userPassword}
            />
            <button type="submit">Register</button>
        </form>
            <Link to="/login">Already have an account?</Link>
        </div>
    );
}
import React, {useState, useEffect} from 'react';
import {useNavigate} from "react-router-dom";
import io from 'socket.io-client';
import axios from 'axios';

const SOCKET_SERVER_URI = "http://localhost:5000"

export default function Chat() {
    const navigate = useNavigate();
    const [inviteEmail, setInviteEmail] = useState("");
    const [currentChatId, setCurrentChatId] = useState("");
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const [socket, setSocket] = useState(null);
    const user = JSON.parse(localStorage.getItem("user"));
    useEffect(() => {
        const newSocket = io(SOCKET_SERVER_URI);
        setSocket(newSocket);
        console.log("Attempting to connect to server");
        newSocket.on('connect', () => {
            console.log("Socket connected successfully", newSocket.id);
        });
        newSocket.on('receiveMessage', (data) => {
            setMessages(messages => [...messages, data]);
            console.log("Received Message:"+data);
        })
        return () => {
            if(newSocket) {
                newSocket.disconnect();
                console.log("Socket disconnected");
            }
        };
    }, []);
    const logoutHandler = () => {
        localStorage.removeItem("jwtToken");
        navigate('/login');
    }
    const sendMessage = () => {
        if(!socket){
            console.log("NO Connection");
            return;
        }
        console.log(user);
        socket.emit('sendMessage', {
            chatId: currentChatId,
            message: message,
            senderId: user._id
        });
        setMessages(messages => [...messages, message]);
        setMessage("");
        console.log(messages);
    }
    const newChat = async () => {
        const config =  {
            headers: {
                authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
            }
        }
        const response = await axios.post('/chat/newPrivateChat', {
            userEmail: inviteEmail
        }, config);
        console.log("Response:"+response.data);
        socket.emit('joinChat', response.data.chatId);
        setCurrentChatId(response.data.chatId);
    }
    return (
        <div>
            <button id="logOutButton" onClick={logoutHandler}>Log Out</button>
            <label htmlFor="inviteEmail">Enter email to invite:</label>
            <input
                type="email"
                id="inviteEmail"
                onChange={(e) => {
                    setInviteEmail(e.target.value);
                }}
                value={inviteEmail}
            />
            <button id="inviteNewUser" onClick={newChat}>Invite</button>
            <div>
                <ul>
                    {messages.map((message, index) => {
                        return <li key={index} className={message.senderId===user?._id?"right":"left"}>{message.message}</li>
                    })}
                </ul>
                <label htmlFor="sendMessage">Enter Message:</label>
                <input
                    type="text"
                    id="sendMessage"
                    onChange={(e) => {
                        setMessage(e.target.value);
                    }}
                    value={message}
                />
                <button id="sendMessage" onClick={sendMessage}>Send Message</button>
            </div>
        </div>
    );
}
import React, { createContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { postMessage } from '../services/chatService';

export const ChatContext = createContext();

const socket = io('http://localhost:5000');

export const ChatProvider = ({ children }) => {
    const [messages, setMessages] = useState([]);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        socket.on('message', message => setMessages(prev => [...prev, message]));
        socket.on('users', setUsers);
        return () => {
            socket.off('message');
            socket.off('users');
        };
    }, []);

    const sendMessage = async (text) => {
        const newMsg = await postMessage(text);
        socket.emit('message', newMsg);
    };

    return (
        <ChatContext.Provider value={{ users, messages, sendMessage }}>
            {children}
        </ChatContext.Provider>
    );
};
import React, { useEffect } from 'react';
import { useChat } from '../hooks/useChat';
import { useMessages } from '../hooks/useMessages';
import ChatHeader from './ChatHeader';
import MessageItem from './MessageItem';
import MessageInput from './MessageInput';
import UserList from './UserList';
import styles from './style.module.css';

const ChatWindow = () => {
    const { users } = useChat();
    const { messages } = useMessages();

    return (
        <div className={styles.chatContainer}>
            <UserList users={users} />
            <div className={styles.chatBox}>
                <ChatHeader />
                <div className={styles.messageList}>
                    {messages.map(msg => (
                        <MessageItem key={msg.id} message={msg} />
                    ))}
                </div>
                <MessageInput />
            </div>
        </div>
    );
};

export default ChatWindow;import React from 'react';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import UserList from './UserList';
import { useChat } from '../hooks/useChat';

const ChatWindow = () => {
  const { isConnected } = useChat();

  return (
    <div className="flex flex-col md:flex-row gap-4 h-full">
      <div className="hidden md:block w-1/4 bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-all">
        <UserList />
      </div>
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-all">
        <ChatHeader />
        
        {!isConnected && (
          <div className="flex items-center justify-center h-12 bg-yellow-100 dark:bg-yellow-900 border-b border-yellow-200 dark:border-yellow-800">
            <p className="text-yellow-800 dark:text-yellow-200 text-sm flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
              Connecting to chat server...
            </p>
          </div>
        )}
        
        <MessageList />
        <MessageInput />
      </div>
    </div>
  );
};

export default ChatWindow;
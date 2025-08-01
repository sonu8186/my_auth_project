import React from 'react';
import { MessageSquare } from 'lucide-react';
import { useChat } from '../hooks/useChat';

const UserList = ({ isMobile = false }) => {
  const { onlineUsers, typingUsers } = useChat();

  return (
    <div className={`flex flex-col h-full ${isMobile ? '' : 'h-full'}`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <MessageSquare size={18} className="text-blue-600 dark:text-blue-400" />
          Active Users
        </h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        {onlineUsers.length === 0 ? (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            <p>No users online</p>
          </div>
        ) : (
          <ul className="space-y-1">
            {onlineUsers.map((user) => {
              const isTyping = typingUsers.includes(user.id);
              
              return (
                <li key={user.id} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors">
                  <div className="flex items-center">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-800 dark:text-blue-200 font-medium mr-3">
                        {user.username.charAt(0).toUpperCase()}
                      </div>
                      <span className="absolute bottom-0 right-2 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></span>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 dark:text-white truncate">
                        {user.username}
                      </p>
                      
                      {isTyping && (
                        <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
export default UserList;
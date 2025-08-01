import React from 'react';

const MessageItem = ({ message }) => (
    <div>
        <strong>{message.user}:</strong> {message.text}
    </div>
);

export default MessageItem;
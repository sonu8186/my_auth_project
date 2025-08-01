import { useQuery } from '@tanstack/react-query';
import { fetchMessages } from '../services/chatService';

export const useMessages = () => {
    const { data: messages = [] } = useQuery({
        queryKey: ['messages'],
        queryFn: fetchMessages,
    });
    return { messages };
};
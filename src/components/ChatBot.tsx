import { useEffect, useRef, useState } from 'react';
import CounterButton from '@/components/CounterButton.tsx';

interface Message {
  id: number;
  text: string;
}

const ChatBot = () => {
  const initialMessages = [
    { id: 1, text: 'Hello!' },
    { id: 2, text: 'Hello World!' },
  ];
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  const addMessage = () => {
    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, text: `Msg ${prev.length + 1}` },
    ]);
  };

  return (
    <>
      <div className="pt-36">
        <div className="h-40 overflow-y-auto border px-4 py-2 ">
          {messages.map((message) => (
            <p key={message.id}>{message.text}</p>
          ))}

          <div ref={bottomRef} />
        </div>
        <div className="text-center pt-4">
          <CounterButton onClick={addMessage} label={'Add a message'} />
        </div>
      </div>
    </>
  );
};
export default ChatBot;

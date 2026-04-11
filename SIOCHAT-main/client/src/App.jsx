import io from 'socket.io-client';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

// ⚠️ Remplace par l'IP de ton PC
const socket = io('http://192.168.1.26:3000');

function App() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const { pseudo } = useParams();

  function sendMessage(e) {
    e.preventDefault();
    if (message) {
      socket.emit('chat message', { pseudo, message });
      setMessage('');
    }
  }

  useEffect(() => {
    socket.on('chat message', (msg) => {
      console.log(msg);
      setMessages((prevMessages) => [...prevMessages, msg]);
    });

    return () => {
      socket.off('chat message');
    };
  }, []);

  return (
    <div className="bg-gray-100 h-screen flex flex-col max-w-lg mx-auto">
      {/* Header */}
      <div className="bg-blue-900 p-4 text-white flex justify-between items-center">
        <button id="login" className="hover:bg-blue-400 rounded-md p-1">
          <svg width="25px" height="25px" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="6" r="4" stroke="#ffffff" strokeWidth="1.5"></circle>
            <path
              d="M15 20.6151C14.0907 20.8619 13.0736 21 12 21C8.13401 21 5 19.2091 5 17C5 14.7909 8.13401 13 12 13C15.866 13 19 14.7909 19 17C19 17.3453 18.9234 17.6804 18.7795 18"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeLinecap="round"
            ></path>
          </svg>
        </button>

        <span>Chat App</span>

        <div className="relative inline-block text-left">
          <button id="setting" className="hover:bg-blue-400 rounded-md p-1">
            <svg width="30px" height="30px" viewBox="0 0 24 24" fill="none">
              <path
                d="M14.1395 12.0002C14.1395 13.1048 13.2664 14.0002 12.1895 14.0002C11.1125 14.0002 10.2395 13.1048 10.2395 12.0002C10.2395 10.8957 11.1125 10.0002 12.1895 10.0002C13.2664 10.0002 14.1395 10.8957 14.1395 12.0002Z"
                stroke="#ffffff"
                strokeWidth="1.5"
              ></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex flex-col space-y-2">
          {messages.map((msg, index) => (
            <div key={index} className="p-2 bg-white rounded-md shadow-md">
              <strong>{msg.pseudo || "Anonyme"}: </strong> {msg.message}
            </div>
          ))}
        </div>
      </div>

      {/* Message Input */}
      <div className="bg-white p-4 flex items-center">
        <form onSubmit={sendMessage} className="flex w-full">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)} 
            className="flex-1 border rounded-full px-4 py-2 focus:outline-none"
          />

          <button
            type="submit"
            className="bg-blue-900 text-white rounded-full p-2 ml-2 hover:bg-blue-600 focus:outline-none"
          >
            Envoyer
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
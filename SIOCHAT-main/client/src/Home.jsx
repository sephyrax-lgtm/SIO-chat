import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [pseudo, setPseudo] = useState('');
  const navigate = useNavigate();

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (pseudo.trim()) {
      
      navigate(`/App/${pseudo}`);
    } else {
      alert('Veuillez entrer un pseudo!');
    }
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-900 text-white">
  <h1 className="text-2xl mb-6 font-semibold">Bienvenue 😁</h1>
  <h1 className="text-2xl mb-6 font-semibold">Entrez votre pseudo pour commencer le chat</h1>
  <form 
    onSubmit={handleSubmit} 
    className="flex flex-col items-center space-y-6 shadow-xl p-8 rounded-lg bg-gray-800 w-128"  // Largeur agrandie
  >
    <input
      type="text"
      placeholder="Votre pseudo"
      value={pseudo}
      onChange={(e) => setPseudo(e.target.value)} 
      className="border rounded-lg p-4 w-full shadow-md bg-gray-700 text-white border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    <button 
      type="submit" 
      className="bg-blue-500 text-white p-4 rounded-md shadow-md hover:shadow-lg w-full"
    >
      Commencer le chat
    </button>
  </form>
</div>
  );
};

export default Home;

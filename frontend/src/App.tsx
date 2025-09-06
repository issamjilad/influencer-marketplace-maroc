import React, { useEffect, useState } from 'react';

function App() {

  const [apiStatus, setApiStatus] = useState('Connexion...');

  useEffect(() => {

    fetch('http://localhost:5000/api/health')

      .then(res => res.json())

      .then(data => setApiStatus(data.message))

      .catch(() => setApiStatus('Erreur de connexion'));

  }, []);

  return (

    <div className="min-h-screen bg-gray-50 flex items-center justify-center">

      <div className="text-center">

        <h1 className="text-4xl font-bold text-gray-900 mb-4">

          Marketplace Influenceurs Maroc

        </h1>

        <p className="text-lg text-gray-600">

          Status API : {apiStatus}

        </p>

      </div>

    </div>

  );

}

export default App;

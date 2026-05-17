import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data from the backend
    axios.get('http://localhost:5000/')
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-700">
        <h1 className="text-4xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          Frontend + Backend
        </h1>
        
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2 text-gray-300">Backend Response:</h2>
          {loading ? (
            <div className="animate-pulse flex space-x-4 justify-center items-center mt-4">
              <div className="h-4 w-4 bg-blue-400 rounded-full"></div>
              <div className="h-4 w-4 bg-purple-400 rounded-full"></div>
              <div className="h-4 w-4 bg-pink-400 rounded-full"></div>
            </div>
          ) : (
            <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
              <p className="text-green-400 font-mono text-lg">
                {data ? data.message : 'Error connecting to backend'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

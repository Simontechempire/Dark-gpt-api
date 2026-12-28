import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard() {
    const [apiKey, setApiKey] = useState('');
    const [keys, setKeys] = useState([]);

    useEffect(() => {
        const fetchKeys = async () => {
            const response = await axios.get('/api/dashboard/api-keys', {
                headers: { Authorization: Bearer ${localStorage.getItem('user_id')} }
            });
            setKeys(response.data);
        };
        fetchKeys();
    }, []);

    const generateKey = async () => {
        const response = await axios.post('/api/dashboard/generate-key', {
            user_id: localStorage.getItem('user_id')
        });
        setApiKey(response.data.key);
    };

    return (
        <div className="bg-black text-white p-8 rounded-lg shadow-xl">
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

            <div className="mb-6">
                <h2 className="text-xl font-bold mb-4">Generate API Key</h2>
                <button
                    onClick={generateKey}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg"
                >
                    Generate Key (No Limits)
                </button>
            </div>

            <div className="mt-6">
                <h2 className="text-xl font-bold mb-4">Your API Keys</h2>
                {keys.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-gray-800 rounded-lg">
                            <thead>
                                <tr className="bg-gray-700">
                                    <th className="p-2">Key</th>
                                    <th className="p-2">Provider</th>
                                </tr>
                            </thead>
                            <tbody>
                                {keys.map((key) => (
                                    <tr key={key.id} className="border-b border-gray-700">
                                        <td className="p-2">{key.key}</td>
                                        <td className="p-2">{key.provider}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-gray-400">No keys generated yet.</p>
                )}
            </div>
        </div>
    );
}

import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

type User = {
    id: number;
    name: string;
    occupation: string;
};

const App: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        fetch('http://localhost:8080/hello')
            .then((response) => {
                console.log('API Response:', response); // Log the raw response
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json(); // Parse the JSON response
            })
            .then((data) => {
                console.log('Parsed Data:', data); // Log the parsed data
                setUsers(data); // Update state with the data
            })
            .catch((error) => console.error('Error fetching users:', error));
    }, []);

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>User List</h1>
            {users.length > 0 ? (
                <ul>
                    {users.map((user) => (
                        <li key={user.id}>
                            {user.name} - {user.occupation}
                        </li>
                    ))}
                </ul>
            ) : (
                <h2>Loading users...</h2>
            )}
        </div>
    );
};

const rootElement = document.getElementById('root');
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement); // Initialize the React root
    root.render(<App />); // Render the App component
}

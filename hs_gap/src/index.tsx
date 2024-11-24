import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

type UserDetails = {
    name: string;
    occupation: string;
};

const App: React.FC = () => {
    const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
    useEffect(() => {
        fetch('http://localhost:8080/hello')
            .then((response) => {
                console.log('API Response:', response);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then((data: UserDetails) => {
                console.log('Parsed Data:', data);
                setUserDetails(data);
            })
            .catch((error) => console.error('Fetch Error:', error));
    }, []);

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>API Calls Demo</h1>
            {/* Display user details */}
            {userDetails ? (
                <div>
                    <h2>Name: {userDetails.name}</h2>
                    <h3>Occupation: {userDetails.occupation}</h3>
                </div>
            ) : (
                <h2>Loading user details...</h2>
            )}
        </div>
    );
};

const rootElement = document.getElementById('root');
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement); // Initialize the React root
    root.render(<App />); // Render the App component
}

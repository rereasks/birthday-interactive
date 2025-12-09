import React from 'react';
import './Flowers.css';

const Flowers = () => {
    // Generate random positions for flowers
    const flowers = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 5}s`,
        animationDuration: `${5 + Math.random() * 5}s`
    }));

    return (
        <div className="flowers-container">
            {flowers.map(f => (
                <div key={f.id} className="flower" style={{ ...f }}>✿</div>
            ))}
        </div>
    );
};

export default Flowers;

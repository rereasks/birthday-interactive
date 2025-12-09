import React, { useState } from 'react';
import './Envelope.css';

const Envelope = ({ onOpen }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleClick = () => {
        if (!isOpen) {
            setIsOpen(true);
            setTimeout(onOpen, 1000); // Wait for animation
        }
    };

    return (
        <div className={`envelope-container ${isOpen ? 'open' : ''}`} onClick={handleClick}>
            <div className="envelope">
                <div className="flap"></div>
                <div className="pocket"></div>
                <div className="letter">
                    <div className="text">Happy Birthday!</div>
                </div>
                <div className="seal">✿</div>
            </div>
            <div className="instruction">Click to Open</div>
        </div>
    );
};

export default Envelope;

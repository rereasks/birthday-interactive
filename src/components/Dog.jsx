import React from 'react';
import './Dog.css';

const Dog = () => {
    return (
        <div className="dog-container">
            <div className="dog">
                <div className="head">
                    <div className="ear"></div>
                    <div className="eye left"></div>
                    <div className="eye right"></div>
                    <div className="nose"></div>
                </div>
                <div className="body"></div>
                <div className="tail"></div>
                <div className="legs">
                    <div className="leg front-left"></div>
                    <div className="leg front-right"></div>
                    <div className="leg back-left"></div>
                    <div className="leg back-right"></div>
                </div>
            </div>
        </div>
    );
};

export default Dog;

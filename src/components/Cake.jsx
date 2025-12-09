import React, { useState } from 'react';
import './Cake.css';

const Cake = ({ onBlowout }) => {
    const [candlesBlown, setCandlesBlown] = useState(false);

    const handleBlowout = () => {
        if (!candlesBlown) {
            setCandlesBlown(true);
            onBlowout();
        }
    };

    return (
        <div className="cake-container" onClick={handleBlowout}>
            <div className="cake">
                <div className="plate"></div>
                <div className="layer layer-bottom"></div>
                <div className="layer layer-middle"></div>
                <div className="layer layer-top"></div>
                <div className="icing"></div>
                <div className="candles">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="candle">
                            <div className={`flame ${candlesBlown ? 'out' : ''}`}></div>
                        </div>
                    ))}
                </div>
            </div>
            {!candlesBlown && <div className="instruction-text">Make a wish & click to blow!</div>}
            {candlesBlown && <div className="wish-text">Yay!</div>}
        </div>
    );
};

export default Cake;

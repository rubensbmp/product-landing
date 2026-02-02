import React from 'react';
import './Controls.css'; // Reusing styles for consistency

const FONTS = [
    { name: 'Clássica', value: "'Playfair Display', serif" },
    { name: 'Moderna', value: "'Montserrat', sans-serif" },
    { name: 'Manuscrita', value: "'Brush Script MT', cursive" },
    { name: 'Destaque', value: "'Oswald', sans-serif" },
];

const FontSelector = ({ selectedFont, onSelect }) => {
    return (
        <div className="font-grid">
            {FONTS.map((font) => (
                <button
                    key={font.name}
                    className={`font-option ${selectedFont === font.value ? 'selected' : ''}`}
                    style={{ fontFamily: font.value }}
                    onClick={() => onSelect(font.value)}
                >
                    {font.name}
                </button>
            ))}
        </div>
    );
};

export default FontSelector;

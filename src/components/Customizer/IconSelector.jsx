import React from 'react';
import './Controls.css';

// Generating 35 icon indices (5x7 grid)
const ICONS = Array.from({ length: 35 }, (_, i) => ({
    id: `icon-${i + 1}`,
    index: i
}));

const IconSelector = ({ selectedIcon, onSelect }) => {
    return (
        <div className="icon-grid sprite-grid">
            {ICONS.map(({ id, index }) => {
                const row = Math.floor(index / 7);
                const col = index % 7;

                // To crop out the red numbers (top-left of each cell):
                // 1. We increase the background-size (zoom in).
                // 2. We shift the position percentage slightly to the right and bottom.
                // 5x7 grid = 20% width per cell, 14.28% height per cell.
                // We use a slightly larger bg-size and offset the start.
                const posX = (col / 6) * 100;
                const posY = (row / 4) * 100;

                return (
                    <button
                        key={id}
                        className={`icon-option sprite-option ${selectedIcon === id ? 'selected' : ''}`}
                        onClick={() => onSelect(id)}
                        title={`Desenho ${index + 1}`}
                        style={{ backgroundColor: 'white' }} /* Essential for multiply blend */
                    >
                        <div
                            className="sprite-icon"
                            style={{
                                backgroundImage: 'url("/icones sem fundo.png")',
                                backgroundPosition: `${posX}% ${posY}%`,
                                backgroundSize: '700% 500%', // 7 columns, 5 rows
                                width: '36px',
                                height: '36px',
                                mixBlendMode: 'multiply',
                                filter: 'grayscale(1) contrast(1.2)'
                            }}
                        />
                    </button>
                );
            })}
        </div>
    );
};

export default IconSelector;

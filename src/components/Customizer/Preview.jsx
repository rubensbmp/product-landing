import React from 'react';
import './Preview.css';

const Preview = ({ customizations }) => {
    const { name, font, icon, scale } = customizations;

    // Parse icon id (e.g., "icon-1" -> index 0)
    let iconIndex = 0;
    if (icon && icon.includes('-')) {
        iconIndex = parseInt(icon.split('-')[1]) - 1;
    }

    const row = Math.floor(iconIndex / 7);
    const col = iconIndex % 7;

    // Standard 7x5 grid mapping (7 columns, 5 rows)
    const posX = (col / 6) * 100;
    const posY = (row / 4) * 100;

    return (
        <div className="preview-card">
            <div className="product-mockup">
                {/* Background product image */}
                <img
                    src="/knife-clean.jpg"
                    alt="Canivete Personalizado"
                    className="mockup-image"
                />

                {/* Name Engraving Area */}
                {(() => {
                    const textLength = name.length;
                    const baseSize = 2; // Base REM size
                    const autoSize = textLength <= 8 ? baseSize : (baseSize * (8 / textLength));
                    const manualScale = scale || 1;
                    const finalSize = Math.max(0.5, autoSize * manualScale);

                    return (
                        <div
                            className="engraving-text-container"
                            style={{ fontFamily: font }}
                        >
                            <div
                                className="engraving-content"
                                style={{ fontSize: `${finalSize}rem` }}
                            >
                                {name || 'Seu Nome'}
                            </div>
                        </div>
                    );
                })()}

                {/* Icon Engraving Area */}
                <div className="engraving-icon-container">
                    <div className="engraving-content">
                        <div
                            className="preview-sprite-icon"
                            style={{
                                backgroundImage: 'url("/icones sem fundo.png")',
                                backgroundPosition: `${posX}% ${posY}%`,
                                backgroundSize: '700% 500%',
                                width: '60px',
                                height: '60px',
                                mixBlendMode: 'multiply',
                                filter: 'grayscale(1) contrast(1.2)'
                            }}
                        />
                    </div>
                </div>
            </div>
            <div className="preview-badge">Preview em Tempo Real</div>
        </div>
    );
};

export default Preview;

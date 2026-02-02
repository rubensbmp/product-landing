import React from 'react';
import FontSelector from './FontSelector';
import IconSelector from './IconSelector';
import './Controls.css';

const Controls = ({ customizations, setCustomizations }) => {
    const handleChange = (field, value) => {
        setCustomizations(prev => ({
            ...prev,
            [field]: value
        }));
    };

    return (
        <div className="controls-panel">

            {/* Name Input */}
            <div className="control-group">
                <label className="control-label">1. Digite o Nome</label>
                <input
                    type="text"
                    className="text-input"
                    placeholder="Ex: Maria Silva"
                    value={customizations.name}
                    maxLength={20}
                    onChange={(e) => handleChange('name', e.target.value)}
                />
                <span className="char-count">{customizations.name.length}/20</span>
            </div>

            {/* Font Size Slider */}
            <div className="control-group">
                <label className="control-label">
                    Ajuste de Tamanho (Opcional)
                    <span style={{ float: 'right', fontWeight: 'normal' }}>
                        {(customizations.scale || 1).toFixed(1)}x
                    </span>
                </label>
                <div className="slider-container">
                    <span style={{ fontSize: '0.8rem' }}>A-</span>
                    <input
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.1"
                        value={customizations.scale || 1}
                        className="range-input"
                        onChange={(e) => handleChange('scale', parseFloat(e.target.value))}
                    />
                    <span style={{ fontSize: '1.2rem' }}>A+</span>
                </div>
            </div>

            {/* Font Selector */}
            <div className="control-group">
                <label className="control-label">2. Escolha a Fonte</label>
                <FontSelector
                    selectedFont={customizations.font}
                    onSelect={(font) => handleChange('font', font)}
                />
            </div>

            {/* Icon Selector */}
            <div className="control-group">
                <label className="control-label">3. Escolha um Desenho</label>
                <IconSelector
                    selectedIcon={customizations.icon}
                    onSelect={(icon) => handleChange('icon', icon)}
                />
            </div>

            <button className="buy-button">
                Comprar Agora
            </button>
        </div>
    );
};

export default Controls;

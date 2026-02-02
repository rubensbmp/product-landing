import React from 'react';
import Preview from './Customizer/Preview';
import Controls from './Customizer/Controls';
import './Hero.css';

const Hero = ({ customizations, setCustomizations }) => {
    return (
        <section className="hero">
            <div className="hero-content">
                <div className="hero-text-side">
                    <h1 className="hero-title">
                        Originalidade e Durabilidade <span>em cada elemento!</span>
                    </h1>
                    <p className="hero-subtitle">
                        Desde 1980, produzindo as melhores facas, canivetes e artigos de couro no coração de Barretos. Personalize sua peça agora.
                    </p>
                    <div className="hero-cta-group">
                        <button className="btn btn-primary">PERSONALIZAR AGORA</button>
                        <a href="/Catalogo 15.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">ver catálogo</a>
                    </div>
                </div>

                <div className="customizer-window">
                    <div className="customizer-header">
                        <div className="browser-dot dot-red"></div>
                        <div className="browser-dot dot-yellow"></div>
                        <div className="browser-dot dot-green"></div>
                    </div>
                    <div className="customizer-body">
                        <div className="customizer-preview">
                            <Preview customizations={customizations} />
                        </div>
                        <div className="customizer-controls">
                            <Controls
                                customizations={customizations}
                                setCustomizations={setCustomizations}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

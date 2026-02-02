import React from 'react';
import { Truck, ShieldCheck, Gift } from 'lucide-react';
import './Features.css';

const features = [
    {
        icon: Truck,
        title: "Facas Artesanais",
        desc: "Cabos de alumínio e madeira forjados com o mais alto padrão de qualidade e tradição."
    },
    {
        icon: ShieldCheck,
        title: "Canivetes de Bolso",
        desc: "Modelos tradicionais e modernos, robustos e ideais para o uso diário ou coleção."
    },
    {
        icon: Gift,
        title: "Artigos em Couro",
        desc: "Bainhas, cintos e moda country feitos com couro legítimo e acabamento superior."
    }
];

const Features = () => {
    return (
        <section className="features-section" id="catalogo">
            <div className="container">
                <div className="features-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2>Nossa Produção</h2>
                    <p>Qualidade e resistência em cada detalhe artesanal.</p>
                </div>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">
                                <feature.icon size={32} />
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="about-branding-section" id="sobre">
                    <div className="about-content">
                        <h2>Sobre a Original Couros & Pirâmide Barretos</h2>
                        <p>
                            Desde a nossa fundação em 1980, a "Original Couros & Pirâmide Barretos" tem sido um marco na produção de facas e artigos de couro de alta qualidade, especialmente desenhados para o público apaixonado pela cultura country. Localizados no coração de Barretos, nos inspiramos na robustez e na tradição deste universo para criar produtos que não apenas atendam, mas superem as expectativas de nossos clientes.
                        </p>
                        <p>
                            Cada peça é forjada com o mais alto padrão de qualidade, garantindo não apenas um acabamento superior, mas também a durabilidade e a robustez que se espera de um verdadeiro artigo country.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;

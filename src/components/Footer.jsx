import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <img src="/Logo Original piramide novo.png" alt="Original Couros Logo" className="footer-logo" />
                        <p>A tradição do couro e do aço desde 1980.</p>
                    </div>
                    <div className="footer-contact">
                        <p><strong>Email:</strong> josebampa@terra.com.br</p>
                        <p><strong>Telefone:</strong> (17) 98820-4217</p>
                        <p><strong>Local:</strong> Barretos, SP</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2024 Original Couros & Pirâmide Barretos. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

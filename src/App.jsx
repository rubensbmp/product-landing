import { useState } from 'react'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'
import './App.css'

function App() {
    const [customizations, setCustomizations] = useState({
        name: '',
        font: 'var(--font-serif)', // Default font
        icon: 'icon-1',
        scale: 1
    });

    return (
        <div className="app-wrapper">
            <header className="header">
                <div className="header-inner">
                    <div className="logo-container">
                        <img src="/Logo Original piramide novo.png" alt="Original Couros Logo" className="header-logo" />
                    </div>
                    <nav className="header-nav">
                        <a href="#sobre" className="nav-link">Sobre Nós</a>
                        <a href="/Catalogo 15.pdf" target="_blank" rel="noopener noreferrer" className="nav-link">Catálogo</a>
                        <button className="btn btn-primary">Fale Conosco</button>
                    </nav>
                </div>
            </header>
            <main className="main-content">
                <Hero
                    customizations={customizations}
                    setCustomizations={setCustomizations}
                />
                <Features />
            </main>
            <Footer />
        </div>
    )
}

export default App

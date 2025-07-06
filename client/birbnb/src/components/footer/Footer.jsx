import "./Footer.css"
import { useEffect, useState } from 'react'

function Footer() {

    const [cambioResolucion, setcambioResolucion] = useState(false);
    useEffect(() => {
        const handleResize = () => {
        const changeResolution = window.innerWidth <= 1100;
        if (changeResolution !== cambioResolucion) {
            setcambioResolucion(changeResolution);
        }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [cambioResolucion]); 

    if(!cambioResolucion)
    return (
        <footer className="footer-container">
            <div className="footer-content">
                <div className="footer-brand">
                    <img src="/LOGO.svg" alt="Birbnb" className="footer-logo" />
                    <p className="footer-frase">Comodidad asegurada</p>
                </div>
                
                <div className="footer-section">
                    <h4>Soporte</h4>
                    <p>Centro de ayuda</p>
                    <p>Atención al cliente</p>
                </div>
                
                <div className="footer-section">
                    <h4>Anfitrión</h4>
                    <p>Beneficios ilimitados</p>
                    <p>Recursos para anfitriones</p>
                </div>
            </div>
            
            <div className="footer-bottom">
                <p>&copy; 2025 Birbnb. Todos los derechos reservados.</p>
            </div>
        </footer>
    ); else 
    return (
        <footer className="footer-container">
            <div className="footer-content">
                <div className="footer-brand">
                    <img src="/LOGO.svg" alt="Birbnb" className="footer-logo" />
                    <p className="footer-frase">Comodidad asegurada</p>
                </div>
                
                <div className="footer-info">
                    <div className="footer-section">
                        <h4>Soporte</h4>
                        <p>Centro de ayuda</p>
                        <p>Atención al cliente</p>
                    </div>
                    
                    <div className="footer-section">
                        <h4>Anfitrión</h4>
                        <p>Beneficios ilimitados</p>
                        <p>Recursos para anfitriones</p>
                    </div>
                </div>
            </div>
            
            <div className="footer-bottom">
                <p>&copy; 2025 Birbnb. Todos los derechos reservados.</p>
            </div>
        </footer>
    )
}

export default Footer
import "./Footer.css"
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <>
            <div className="footer-container">
                <div className="footer-button">
                    <button>
                        Registra tu alojamiento
                    </button>
                </div>
                <div>
                    <ul className="footer-list">
                        <li className="footer-list-element"><Link to="/">Tu cuenta</Link></li>
                        <li className="footer-list-element"><Link to="/">Gestiona tus reservas online</Link></li>
                        <li className="footer-list-element"><Link to="/">Atencion al cliente</Link></li>
                        <li className="footer-list-element"><Link to="/">Conviertete en afiliado</Link></li>
                    </ul> 
                </div>
            </div>
            <div class="info-extra">
                <ul>
                    <li>prueba 1</li>
                    <li>prueba 2</li>
                    <li>prueba 3</li>
                </ul>
            </div>
        </>
    )
}
export default Footer
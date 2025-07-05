import "./Footer.css"
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <>
            <div id="footer" className="footer-container">
                {/* <div className="footer-button">
                    <button>
                        Registra tu alojamiento
                    </button>
                </div> */}
                <div>
                    <ul className="footer-list">
                        <li className="footer-list-element"><Link to="/">Tu cuenta</Link></li>
                        <li className="footer-list-element"><Link to="/">Gestiona tus reservas online</Link></li>
                        <li className="footer-list-element"><Link to="/">Atencion al cliente</Link></li>
                        <li className="footer-list-element"><Link to="/">Conviertete en afiliado</Link></li>
                    </ul> 
                </div>
            </div>
        </>
    )
}
export default Footer
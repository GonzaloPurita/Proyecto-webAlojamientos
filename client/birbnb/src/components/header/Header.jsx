import "./Header.css"
import { Link } from 'react-router-dom';

function Header() {
    return (
        <div className="header-container">
            <img className="logo" src="/LOGO.svg" alt="Logo de birbnb"/>
            <nav>
                <ul className="header-list">
                    <li className="header-list-element"><Link to="/">Publicar Alojamiento</Link></li>
                    <li className="header-list-element"><Link href="/">Ayuda</Link></li>
                    <li className="header-list-element"><Link to="/booking">Mis reservas</Link></li>
                    <li className="header-list-element"><Link href="/">Iniciar Sesión</Link></li>
                    <li className="header-list-element"><Link to="/notifications"><i className='bx  bx-bell'></i> </Link></li>
                </ul>       
            </nav>
        </div>
    )
}

export default Header
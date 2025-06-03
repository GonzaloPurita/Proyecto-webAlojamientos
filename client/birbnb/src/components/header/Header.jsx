import { Link } from 'react-router-dom';

function Header() {
    return (
        <>
            <img src="/LOGO.png" alt="Logo de birbnb"
            width="120"
            height="40" />
            <nav>
                <ul>
                    <li><Link href="/">PublicarAlojamiento</Link></li>
                    {/* <li><Link href="/">Ayuda</Link></li>
                    <li><Link href="/">Notificaciones</Link></li> */}
                    <li><Link href="/bookings">Mis reservas</Link></li>
                    <li><Link href="/myAccomodations">Mis alojamientos</Link></li>
                    {/* <li><Link href="/">Iniciar Sesión</Link></li> */}
                    <li><Link href="/"><i class='bx  bx-bell'></i> </Link></li>
                </ul>
                
            </nav>
        </>
    )
}

export default Header
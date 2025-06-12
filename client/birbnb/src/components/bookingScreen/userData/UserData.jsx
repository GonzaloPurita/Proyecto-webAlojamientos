import './UserData.css';

function UserData() {
    return (
        <div className="usuario-data">
            <h3>Introduce tus datos</h3>
            <div className="intro-ingresoDato">
                <div className="circulo">✔</div>
                <p>¡Ya casi estás! Solo tienes que rellenar los campos marcados con <span>*</span></p>
            </div>
            <div className="ingreso-datos-container">
                <div className="data-nombreYapellido">
                    <div className="data-nombre">
                        <label>Nombre</label>
                        <input type="text" />
                    </div>
                    <div className="data-apellido">
                        <label>Apellido *</label>
                        <input type="text" />
                    </div>
                </div>
                <div className="data-email">
                    <label>Email *</label>
                    <input type="email" />
                    <p>El e-mail de confirmación se enviará a esta dirección</p>
                </div>
            </div>
        </div>
    )
}

export default UserData
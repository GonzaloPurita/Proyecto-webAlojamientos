import './UserData.css';

function UserData() {
    return (
        <div className="usuario-data">
            <h3>Introduce tus datos</h3>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div className="circulo">✔</div>
                <p>¡Ya casi estás! Solo tienes que rellenar los campos marcados con <span>*</span></p>
            </div>
            <div style={{ display: "flex", gap: "1rem" }}>
                <div>
                    <label>Nombre</label>
                    <input type="text" />
                </div>
                <div>
                    <label>Apellido *</label>
                    <input type="text" />
                </div>
            </div>
            <div>
                <label>Email *</label>
                <input type="email" />
                <small>El e-mail de confirmación se enviará a esta dirección</small>
            </div>
        </div>
    )
}

export default UserData
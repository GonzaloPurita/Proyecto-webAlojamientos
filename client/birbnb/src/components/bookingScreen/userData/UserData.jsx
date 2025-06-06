

function UserData() {
    return (
        <div>
            <h3>Introduce tus datos</h3>
            <p>¡Ya casi estás! Solo tienes que rellenar los campos marcados con *</p>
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
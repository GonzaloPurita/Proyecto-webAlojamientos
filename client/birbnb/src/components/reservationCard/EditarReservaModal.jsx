import { Modal, DatePicker, InputNumber, Form, Spin } from 'antd'
import { useState } from 'react'
import dayjs from 'dayjs'
import { putReserva } from '../../services/bookingServices'
import { useMisReservasContext } from '../../store/MisReservasContext'
import { obtenerFechasOcupadas } from "../../services/accommodationServices.js"

const { RangePicker } = DatePicker

function EditarReservaModal({ open, onCancel, onSubmit, reserva, usuarioId, alojamiento }) {
  const [fechas, setFechas] = useState([
    dayjs(reserva.rangoFechas.fechaInicio),
    dayjs(reserva.rangoFechas.fechaFin)
  ])
  const [cantidad, setCantidad] = useState(reserva.cantHuespedes)
  const [errorAlModificar, setErrorAlModificar] = useState(false)
  const [detalleErrorAlModificar, setDetalleErrorAlModificar] = useState("")
  const [loading, setLoading] = useState(false)
  const [exito, setExito] = useState(false)
  const {setRecargarReservas} = useMisReservasContext()
  
  const fechasOcupadas = obtenerFechasOcupadas(alojamiento)
  const disabledDate = (current) => {
    return fechasOcupadas.some(fecha => current.isSame(fecha, 'day'))
  }

  const handleOk = async () => {
    setLoading(true)
    setErrorAlModificar(false)
    setDetalleErrorAlModificar("")
    setExito(false)

    const resultadoPut = await putReserva(reserva.id, {
      alojamientoId: reserva.alojamiento,
      huespedId: usuarioId,
      rangoFechas: {
        fechaInicio: fechas[0].toISOString(),
        fechaFin: fechas[1].toISOString()
      },
      precioPorNoche: reserva.precioPorNoche,
      cantHuespedes: cantidad
    })
    console.log("Resultado put", resultadoPut)
    setRecargarReservas(true)


    if (resultadoPut.ok) {
      setExito(true)
      setTimeout(() => {
        setLoading(false)
        setExito(false)
        onSubmit(resultadoPut.data)
      }, 2000)
    } else {
      setLoading(false)
      setErrorAlModificar(true)
      setDetalleErrorAlModificar(resultadoPut.error)
    }
  }

  const cantidadInvalida = cantidad > alojamiento.cantHuespedes;
  
  return (
    <Modal
      title="Modificar Reserva"
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      okText="Guardar cambios"
      cancelText="Cancelar"
      okButtonProps={{
        style: {
          backgroundColor: '#003580',
          color: '#fff',
        },
        disabled: loading || exito || cantidadInvalida,
      }}
      cancelButtonProps={{
        style: {
          backgroundColor: '#bb0000c7',
          color: '#fff',
        },
        disabled: loading || exito,
      }}
    >
      {loading ? (
        <div style={{ textAlign: 'center', padding: '30px 0' }}>
          <Spin size="large" />
          <div style={{ marginTop: 16, fontSize: 16 }}>
            {exito ? '¡Reserva modificada con éxito!' : 'Guardando cambios...'}
          </div>
        </div>
      ) : (
        <Form layout="vertical">
          <Form.Item label="Rango de fechas">
            <RangePicker
              value={fechas}
              disabledDate={disabledDate}
              onChange={(values) => setFechas(values)}
              style={{ width: '100%' }}
              renderExtraFooter={() => (
                <div style={{ textAlign: 'center', fontSize: 15, color: '#888' }}>
                    Las fechas marcadas en gris no están disponibles
                </div>
              )}
            />
          </Form.Item>
          <Form.Item label="Cantidad de huéspedes">
            <InputNumber
              min={1}
              value={cantidad}
              onChange={setCantidad}
              style={{ width: '100%' }}
            />
            {cantidad > alojamiento.cantHuespedes && (
              <div style={{ color: 'red', fontSize: '13px', marginTop: '6px' }}>
                Puedes elegir hasta {alojamiento.cantHuespedes} huéspedes
              </div>
            )}
          </Form.Item>
          {errorAlModificar && (
            <div style={{ color: 'red', fontSize: '13px', marginTop: 8 }}>
              {detalleErrorAlModificar}
            </div>
          )}
        </Form>
      )}
    </Modal>
  )
}

export default EditarReservaModal

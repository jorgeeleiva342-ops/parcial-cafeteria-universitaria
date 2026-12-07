import { useState } from 'react'
import "./OrdenPedido.css"
import { collection, addDoc } from "firebase/firestore";
import { db } from '../../firebase/config.js';

const OrdenPedido = ({ plato, onPedidoGuardado }) => {

    const [cantidad, setCantidad] = useState(1)
    const [mensaje, setMensaje] = useState("")

    // El total se calcula automáticamente con el precio y la cantidad
    const total = plato ? plato.precio * cantidad : 0

    const handleSubmit = (e) => {
        e.preventDefault()
        const cliente = e.target.cliente.value

        const setDataToFirebase = async () => {
            const docRef = await addDoc(collection(db, "pedidos"), {
                platoSeleccionado: plato.plato,
                precio: plato.precio,
                cliente: cliente,
                cantidad: cantidad,
                total: total
            });
            console.log("Pedido guardado con ID: ", docRef.id);
            setMensaje(`Pedido confirmado para ${cliente}. Total: $${total.toLocaleString('es-CO')}. Recógelo en caja.`)
            e.target.reset()
            setCantidad(1)
            onPedidoGuardado()
        }
        setDataToFirebase();
    }

    return (
        <section id='ordenPedido'>
            <h2>ORDEN DE PEDIDO</h2>
            {
                plato != null ?
                    <form onSubmit={handleSubmit}>
                        <div id='platoElegido'>
                            <p>Plato elegido:</p>
                            <h3>{plato.plato}</h3>
                            <p>Precio unitario: ${plato.precio.toLocaleString('es-CO')}</p>
                        </div>
                        <input type="text" id="cliente" placeholder='Nombre del estudiante' required />
                        <label>Cantidad de almuerzos
                            <input
                                type="number"
                                id="cantidad"
                                min="1"
                                value={cantidad}
                                onChange={(e) => setCantidad(Number(e.target.value))}
                                required
                            />
                        </label>
                        <p id='total'>Total: ${total.toLocaleString('es-CO')}</p>
                        <button type='submit'>Confirmar pedido</button>
                    </form>
                    :
                    <p id='vacio'>Elige un plato del menú para hacer tu pedido.</p>
            }
            {mensaje && <p id='mensaje'>{mensaje}</p>}
        </section>
    )
}

export default OrdenPedido

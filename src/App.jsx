import { useState } from 'react'
import "./App.css"
import MenuDisponible from './Components/MenuDisponible/MenuDisponible.jsx'
import OrdenPedido from './Components/OrdenPedido/OrdenPedido.jsx'

const App = () => {

  // Plato que el estudiante elige en el menú (se comparte entre los dos componentes)
  const [platoElegido, setPlatoElegido] = useState(null)

  return (
    <div id='app'>
      <header>
        <h1>Registro de Turnos en Cafetería Universitaria</h1>
        <p>Consulta el menú del día y genera tu pedido para recoger en caja</p>
      </header>
      <main>
        <MenuDisponible
          platoElegido={platoElegido}
          onElegir={setPlatoElegido}
        />
        <OrdenPedido
          plato={platoElegido}
          onPedidoGuardado={() => setPlatoElegido(null)}
        />
      </main>
    </div>
  )
}

export default App

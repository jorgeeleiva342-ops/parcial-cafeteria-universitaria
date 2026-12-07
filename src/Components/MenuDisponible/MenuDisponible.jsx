import { useState, useEffect } from 'react'
import "./MenuDisponible.css"
import { collection, getDocs } from "firebase/firestore";
import { db } from '../../firebase/config.js';

const MenuDisponible = ({ platoElegido, onElegir }) => {

    const [menu, setMenu] = useState([])
    const [cargando, setCargando] = useState(true)

    // Leer los documentos de la colección menu_dia al cargar el componente
    useEffect(() => {
        const getMenu = async () => {
            const querySnapshot = await getDocs(collection(db, "menu_dia"));
            const menuArray = [];
            querySnapshot.forEach((doc) => {
                menuArray.push({ id: doc.id, ...doc.data() });
            });
            setMenu(menuArray);
            setCargando(false);
        };
        getMenu();
    }, [])

    return (
        <section id='menuDisponible'>
            <h2>MENÚ DEL DÍA</h2>
            <p id='ayuda'>Haz clic en un plato para elegirlo</p>
            {
                cargando ?
                    <p>Cargando menú...</p>
                    :
                    menu.length > 0 ?
                        menu.map((item) => (
                            <article
                                key={item.id}
                                className={`plato ${!item.disponible ? 'agotado' : ''} ${platoElegido?.id === item.id ? 'elegido' : ''}`}
                                onClick={() => item.disponible && onElegir(item)}
                            >
                                <h3>{item.plato}</h3>
                                <p className='precio'>${item.precio.toLocaleString('es-CO')}</p>
                                {!item.disponible && <span>No disponible</span>}
                            </article>
                        ))
                        :
                        <p>No hay platos en el menú.</p>
            }
        </section>
    )
}

export default MenuDisponible

const numeroWhatsApp = "50252157800"; // PON TU NÚMERO AQUÍ

let selecciones = {};

function cambiarColor(idProducto, nuevaImagen, nombreColor) {
    document.getElementById(`img-${idProducto}`).src = nuevaImagen;
    if (!selecciones[idProducto]) selecciones[idProducto] = {};
    selecciones[idProducto].color = nombreColor;
}

function seleccionarTalla(idProducto, tallaElegida, botonElemento) {
    const botones = document.querySelectorAll(`.talla-btn-${idProducto}`);
    botones.forEach(btn => btn.classList.remove('talla-activa'));
    botonElemento.classList.add('talla-activa');

    if (!selecciones[idProducto]) selecciones[idProducto] = {};
    selecciones[idProducto].talla = tallaElegida;
}

function comprarProducto(idProducto) {
    const producto = productos.find(p => p.id === idProducto);
    const seleccion = selecciones[idProducto] || {};
    const talla = seleccion.talla;
    const color = seleccion.color || producto.colores[0].nombre;

    if (!talla) {
        alert("¡Hey! Por favor selecciona una talla antes de comprar. ⚡️");
        return;
    }

    const mensaje = `¡Hola The Popular! ⚡️ Quiero pedir: *${producto.nombre}*\n- Talla: ${talla}\n- Color: ${color}\n- Precio: ${producto.precio}\n¿Cómo procedemos?`;
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}

function generarTarjetaProducto(producto) {
    return `
        <div class="group flex flex-col mb-8">
            <div class="relative aspect-[3/4] bg-[#2a3042] overflow-hidden mb-3 rounded-sm">
                ${producto.nuevo ? '<span class="absolute top-2 left-2 bg-[#efefef] text-[#1b1f2b] text-[10px] font-bold px-2 py-1 uppercase tracking-widest z-10 shadow-md">New</span>' : ''}
                
                <img id="img-${producto.id}" src="${producto.colores[0].img}" class="w-full h-full object-cover transition duration-500 ease-in-out">
                
                <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1b1f2b]/90 to-transparent pt-12 pb-4 opacity-0 group-hover:opacity-100 transition duration-300 flex justify-center">
                    <button onclick="comprarProducto('${producto.id}')" class="w-11/12 bg-[#efefef] text-[#1b1f2b] font-['Montserrat'] font-bold text-xs py-3 uppercase tracking-widest hover:bg-white shadow-xl">
                        Pedir
                    </button>
                </div>
            </div>

            <div class="flex flex-col space-y-2">
                <div class="flex justify-between items-start">
                    <div class="w-2/3">
                        <h3 class="font-['Montserrat'] text-xs md:text-sm font-bold text-[#efefef] truncate mb-0.5">${producto.nombre}</h3>
                        <p class="font-['Poppins'] text-xs text-gray-400">${producto.precio}</p>
                    </div>
                    <div class="flex flex-wrap justify-end gap-1 w-1/3">
                        ${producto.colores.map(c => `
                            <button onclick="cambiarColor('${producto.id}', '${c.img}', '${c.nombre}')" 
                                    title="${c.nombre}"
                                    class="w-4 h-4 rounded-full border border-gray-600 focus:outline-none focus:border-white transition" 
                                    style="background-color: ${c.hex};"></button>
                        `).join('')}
                    </div>
                </div>

                <div class="flex flex-wrap gap-1.5 mt-1">
                    ${producto.tallas.map(t => `
                        <button onclick="seleccionarTalla('${producto.id}', '${t}', this)" 
                                class="talla-btn-${producto.id} border border-gray-600 text-[9px] md:text-[10px] px-2.5 py-1 text-gray-400 hover:text-[#efefef] hover:border-[#efefef] transition uppercase rounded-sm">
                            ${t}
                        </button>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. LÓGICA DEL MENÚ MÓVIL (Responsivo)
    const btnMenu = document.getElementById('mobile-menu-btn');
    const menuMovil = document.getElementById('mobile-menu');
    if(btnMenu && menuMovil) {
        btnMenu.addEventListener('click', () => {
            menuMovil.classList.toggle('opacity-0');
            menuMovil.classList.toggle('pointer-events-none');
            const icon = btnMenu.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
            document.body.style.overflow = menuMovil.classList.contains('opacity-0') ? 'auto' : 'hidden';
        });
    }

    // 2. INYECTAR PRODUCTOS
    const gridNuevos = document.getElementById('grid-nuevos');
    if(gridNuevos && typeof productos !== 'undefined') {
        const dropsNuevos = productos.filter(p => p.nuevo === true);
        gridNuevos.innerHTML = dropsNuevos.map(generarTarjetaProducto).join('');
    }

    const gridCatalogo = document.getElementById('grid-catalogo');
    if(gridCatalogo && typeof productos !== 'undefined') {
        gridCatalogo.innerHTML = productos.map(generarTarjetaProducto).join('');

        const botonesFiltro = document.querySelectorAll('.filtro-btn');
        botonesFiltro.forEach(boton => {
            boton.addEventListener('click', (e) => {
                botonesFiltro.forEach(b => {
                    b.classList.remove('text-[#efefef]', 'border-[#efefef]');
                    b.classList.add('text-gray-500', 'border-transparent');
                });
                e.target.classList.remove('text-gray-500', 'border-transparent');
                e.target.classList.add('text-[#efefef]', 'border-[#efefef]');

                const categoria = e.target.dataset.cat;
                if(categoria === 'Todos') {
                    gridCatalogo.innerHTML = productos.map(generarTarjetaProducto).join('');
                } else {
                    const filtrados = productos.filter(p => p.categoria === categoria);
                    gridCatalogo.innerHTML = filtrados.map(generarTarjetaProducto).join('');
                }
            });
        });
    }
});
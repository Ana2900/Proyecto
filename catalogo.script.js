const lista = document.getElementById('lista');
const filtro = document.getElementById('filtro');
const orden = document.getElementById('orden');


const carritoLista = document.getElementById('carrito-lista');
const carritoContador = document.getElementById('carrito-contador');
const totalMonto = document.getElementById('total-monto');
const botonFinalizar = document.getElementById('finalizar-compra');


let carrito = []; 


const juegosIniciales = [
    {
        "id": 1,
        "titulo": "Cyberpunk Runner",
        "precio": 59.99,
        "etiquetas": ["mundo abierto", "accion", "ciencia ficcion", "rpg"],
        "portada": "Cyberpunk-runner.png",
        "descripcion": "Un RPG masivo de mundo abierto ambientado en una metrópolis futurista distópica."
    },
    {
        "id": 2,
        "titulo": "Mystic",
        "precio": 39.50,
        "etiquetas": ["aventura", "fantasia", "narrativa", "puzzle"],
        "portada": "mystic.png",
        "descripcion": "Explora islas secretas llenas de magia, resuelve acertijos y descubre secretos ancestrales."
    },
    {
        "id": 3,
        "titulo": "Galaxy War V",
        "precio": 45.00,
        "etiquetas": ["estrategia", "espacial", "gestion"],
        "portada": "Galaxy-war.png",
        "descripcion": "Comanda tu flota, coloniza planetas y domina la galaxia en este épico juego de estrategia."
    },
    {
        "id": 4,
        "titulo": "Pixel Fighter 2000",
        "precio": 19.99,
        "etiquetas": ["lucha", "arcade", "retro", "multijugador"],
        "portada": "2000.png",
        "descripcion": "Clásico juego de lucha 2D con un estilo de arte pixelado y combos frenéticos."
    },
    {
        "id": 5,
        "titulo": "Infinite Drift",
        "precio": 29.99,
        "etiquetas": ["carreras", "simulacion", "deportes"],
        "portada": "Drift.png",
        "descripcion": "El simulador de carreras definitivo con físicas realistas y modos de derrape intensos."
    },
    {
        "id": 6,
        "titulo": "Dungeon Crawler X",
        "precio": 15.00,
        "etiquetas": ["rpg", "roguelike", "fantasia"],
        "portada": "x.png",
        "descripcion": "Adéntrate en mazmorras generadas proceduralmente, cada muerte es un nuevo comienzo."
    },
    {
        "id": 7,
        "titulo": "Neon City Builder",
        "precio": 49.99,
        "etiquetas": ["simulacion", "gestion", "estrategia", "ciencia ficcion"],
        "portada": "neon.png",
        "descripcion": "Construye la ciudad futurista de tus sueños, gestionando recursos y ciudadanos."
    },
    {
        "id": 8,
        "titulo": "Ancient Relics VR",
        "precio": 65.00,
        "etiquetas": ["aventura", "realidad virtual", "historia"],
        "portada": "Ancient-vr.png",
        "descripcion": "Una inmersión total en ruinas históricas con soporte para Realidad Virtual."
    },
    {
        "id": 9,
        "titulo": "The Last Fortress",
        "precio": 25.50,
        "etiquetas": ["supervivencia", "sandbox", "construccion"],
        "portada": "...png",
        "descripcion": "Sobrevive en un mundo post-apocalíptico construyendo tu fortaleza y gestionando tu equipo."
    },
    {
        "id": 10,
        "titulo": "Cosmic Puzzle",
        "precio": 9.99,
        "etiquetas": ["puzzle", "casual", "logica"],
        "portada": "puzzle.png",
        "descripcion": "Cientos de niveles de desafíos espaciales que pondrán a prueba tu lógica."
    },
    {
        "id": 11,
        "titulo": "Medieval Siege",
        "precio": 32.00,
        "etiquetas": ["estrategia", "guerra", "rts"],
        "portada": "medieval.png",
        "descripcion": "Juego de estrategia en tiempo real ambientado en la época medieval."
    },
    {
        "id": 12,
        "titulo": "Robot Rampage",
        "precio": 14.50,
        "etiquetas": ["arcade", "plataformas", "accion"],
        "portada": "robot.png",
        "descripcion": "Un juego de plataformas frenético donde controlas un robot en una misión de venganza."
    }
];

let items = [...juegosIniciales]; 


function getSortedItems(currentItems) {
    const sortValue = orden.value;
    
    return [...currentItems].sort((a, b) => {
        if (sortValue === 'az') {
            return a.titulo.localeCompare(b.titulo);
        } else if (sortValue === 'za') {
            return b.titulo.localeCompare(a.titulo);
        } else if (sortValue === 'precio-asc') {
            return a.precio - b.precio;
        } else if (sortValue === 'precio-desc') {
            return b.precio - a.precio;
        }
        return 0;
    });
}


function getFilteredItems(currentItems) {
    const query = filtro.value?.toLowerCase() || '';
    if (!query) return currentItems;
    
    return currentItems.filter(it => 
       
        it.titulo.toLowerCase().includes(query) || 
        it.etiquetas.some(tag => tag.toLowerCase().includes(query))
    );
}


function setupCartListeners() {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id); 
            agregarAlCarrito(id);
        });
    });
}

function agregarAlCarrito(id) {
    const juego = juegosIniciales.find(j => j.id === id);
    if (!juego) return;

    const itemEnCarrito = carrito.find(item => item.id === id);

    if (itemEnCarrito) {
        itemEnCarrito.cantidad++;
    } else {
        carrito.push({ ...juego, cantidad: 1 }); 
    }
    
    renderCarrito();
}

function renderCarrito() {
    carritoLista.innerHTML = '';
    let total = 0;

    if (carrito.length === 0) {
        carritoLista.innerHTML = '<li style="text-align: center; color: var(--clr-text-muted);">El carrito está vacío.</li>';
        carritoContador.textContent = 0;
        totalMonto.textContent = '0.00';
        botonFinalizar.disabled = true;
        return;
    }

    carrito.forEach(item => {
        const li = document.createElement('li');
        const subtotal = item.precio * item.cantidad;
        total += subtotal;

        li.innerHTML = `
            <span>${item.titulo} (${item.cantidad}x)</span>
            <span>₡${subtotal.toFixed(2)}</span>
        `;
        carritoLista.appendChild(li);
    });

    carritoContador.textContent = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    totalMonto.textContent = total.toFixed(2);
    botonFinalizar.disabled = false;
}


function renderCatalogo() {

    const filtrados = getFilteredItems(juegosIniciales);
    const finalItems = getSortedItems(filtrados);
    

    lista.innerHTML = '';
    
    if (finalItems.length === 0) {
        lista.innerHTML = '<li class="no-results" style="padding: 2rem; color: var(--clr-text-muted); text-align: center;">No se encontraron juegos con esos criterios.</li>';
        return;
    }
    
    finalItems.forEach((it, index) => {
        const li = document.createElement('li');
        li.className = 'item-juego fade-in';
        li.tabIndex = 0;
        li.setAttribute('data-id', it.id);
        
   
        const etiquetasHTML = it.etiquetas.map(tag => `<li>${tag}</li>`).join('');
        
        li.innerHTML = `
            <img src="${it.portada || 'img/mystic.png'}" alt="Portada del juego ${it.titulo}" />
            <div class="item-content">
                <h3>${it.titulo}</h3>
                <p>${it.descripcion}</p>
                <p class="precio">₡${it.precio.toFixed(2)}</p>
                <ul class="etiquetas">${etiquetasHTML}</ul>
                <button class="add-to-cart" data-id="${it.id}">Añadir al Carrito</button>
            </div>
        `;
        
        
        lista.appendChild(li);
    });
    
    setupCartListeners();
    setupIntersectionObserver();
}


const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target); 
        }
    });
}, { 
    threshold: 0.2, 
});

function setupIntersectionObserver() {
    document.querySelectorAll('.item-juego').forEach(el => obs.unobserve(el));
    document.querySelectorAll('.item-juego').forEach(el => obs.observe(el));
}

filtro.addEventListener('input', renderCatalogo);
orden.addEventListener('change', renderCatalogo);


window.onload = () => {
    renderCatalogo();
    renderCarrito(); 

};

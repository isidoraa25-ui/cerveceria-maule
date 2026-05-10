// 1. Menú Hamburguesa con getElementById y classList.toggle [cite: 9, 10]
const btnMenu = document.getElementById('btnMenu');
const menuList = document.getElementById('menuList');

btnMenu.addEventListener('click', () => {
    menuList.classList.toggle('active');
});

// 2. Galería Automática con setInterval (3000ms) [cite: 11, 12, 13]
const imgElement = document.getElementById('fotoGaleria');
const imagenes = [
    'img/nini.jpg', 
    'img/nono.jpg', 
    'img/EFG.jpg',
];

let i = 0;

setInterval(() => {
    i++;
    if (i >= imagenes.length) { i = 0; }
    imgElement.src = imagenes[i];
}, 3000);

// 3. Redes Sociales: MouseEnter y MouseLeave [cite: 15]
const redes = [
    { id: 'igIcon', color: 'grayscale(0%)' },
    { id: 'tkIcon', color: 'grayscale(0%)' },
    { id: 'wsIcon', color: 'grayscale(0%)' }
];

redes.forEach(red => {
    const icon = document.getElementById(red.id);
    icon.addEventListener('mouseenter', () => {
        icon.style.filter = 'grayscale(0%) brightness(1)'; // Color oficial
        icon.style.transform = 'scale(1.2)';
    });
    icon.addEventListener('mouseleave', () => {
        icon.style.filter = 'grayscale(100%) brightness(0.5)'; // Vuelve a oscuro
        icon.style.transform = 'scale(1)';
    });
});

// 4. Formulario con preventDefault y SweetAlert2 [cite: 17, 18]
const form = document.getElementById('formularioContacto');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Detiene recarga

    Swal.fire({
        title: '¡GRACIAS POR TU INTERÉS!',
        text: 'Tu pedido ha sido registrado con éxito. Salud!',
        icon: 'success', // Requisito para puntaje máximo
        confirmButtonText: 'ACEPTAR',
        confirmButtonColor: '#ffc107',
        background: '#121212',
        color: '#fff'
    });

    form.reset();
});

const switchInput = document.getElementById("modoSwitch");
const textoModo = document.getElementById("modoTexto");

switchInput.addEventListener("change", function() {
    if (!this.checked) {
        // Activamos modo claro
        document.body.classList.add("light-mode");
        textoModo.textContent = "Modo Claro";
    } else {
        // Volvemos a tu diseño original (Oscuro)
        document.body.classList.remove("light-mode");
        textoModo.textContent = "Modo Oscuro";
    }
});
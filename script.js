document.addEventListener('DOMContentLoaded', () => {
    const nombreInput = document.getElementById('nombreInput');
    const agregarBtn = document.getElementById('agregarBtn');
    const sortearBtn = document.getElementById('sortearBtn');
    const nombresAgregadosDiv = document.getElementById('nombresAgregados');

    let nombres = [];

    const validarNombre = (nombre) => {
        return nombre.trim() !== '';
    };

    const actualizarBotonSortear = () => {
        sortearBtn.disabled = nombres.length < 2;
    };

    const agregarNombre = () => {
        const nombre = nombreInput.value;
        if (validarNombre(nombre)) {
            if (!nombres.includes(nombre.trim())) {
                nombres.push(nombre.trim());
                mostrarNombres();
                nombreInput.value = '';
                actualizarBotonSortear();
            } else {
                alert('El nombre ya ha sido agregado.');
            }
        } else {
            alert('Por favor, ingresa un nombre válido (solo letras y no vacío).');
        }
    };

    const mostrarNombres = () => {
        nombresAgregadosDiv.innerHTML = '';
        nombres.forEach(nombre => {
            const span = document.createElement('span');
            span.className = 'nombre-tag';
            span.textContent = nombre;
            nombresAgregadosDiv.appendChild(span);
        });
    };
    
    const sortearAmigoSecreto = () => {
        if (nombres.length < 2) {
            alert('Necesitas al menos dos nombres para sortear.');
            return;
        }

        const indiceAleatorio = Math.floor(Math.random() * nombres.length);
        const amigoSecreto = nombres[indiceAleatorio];

        alert(`El amigo secreto sorteado es: ${amigoSecreto}`);
    };

    agregarBtn.addEventListener('click', agregarNombre);
    nombreInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            agregarNombre();
        }
    });

    sortearBtn.addEventListener('click', sortearAmigoSecreto);
});
document.addEventListener('DOMContentLoaded', () => {
    const formDrop = document.getElementById('form-drop');
    const inputNombre = document.getElementById('drop-nombre');
    const selectCategoria = document.getElementById('drop-categoria');
    const txtDescripcion = document.getElementById('drop-descripcion');
    
    const alertContainer = document.getElementById('alert-container');
    const listaDrops = document.getElementById('lista-drops');
    const totalDropsSpan = document.getElementById('total-drops');
    const mensajeVacio = document.getElementById('mensaje-vacio');

    let contadorDrops = 0;

    formDrop.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = inputNombre.value.trim();
        const categoria = selectCategoria.value;
        const descripcion = txtDescripcion.value.trim();

        if (nombre === '' || categoria === '' || descripcion === '') {
            mostrarAlerta('¡Error! Todos los campos son obligatorios.', 'danger');
            return;
        }

        crearTarjetaDrop(nombre, categoria, descripcion);
        mostrarAlerta('¡Éxito! Producto agregado a la vitrina.', 'success');
        formDrop.reset();
    });

    function mostrarAlerta(mensaje, tipo) {
        alertContainer.innerHTML = '';
        const alerta = document.createElement('div');
        alerta.className = `urban-alert alert-${tipo}`;
        alerta.innerText = mensaje;
        alertContainer.appendChild(alerta);
        setTimeout(() => { alerta.remove(); }, 3000);
    }

    function crearTarjetaDrop(nombre, categoria, descripcion) {
        if (contadorDrops === 0 && mensajeVacio) {
            mensajeVacio.style.display = 'none';
        }

        const cardItem = document.createElement('div');
        cardItem.className = 'card-item-drop';

        let emoji = '👟';
        if (categoria === 'Streetwear') emoji = '👖';
        if (categoria === 'Accesorios') emoji = '👜';

        const infoDiv = document.createElement('div');
        infoDiv.className = 'drop-info';
        infoDiv.innerHTML = `
            <h4>${emoji} ${nombre}</h4>
            <span class="tag-cat">${categoria}</span>
            <p>${descripcion}</p>
        `;

        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn-delete-drop';
        btnDelete.innerHTML = '&times;';
        btnDelete.addEventListener('click', () => {
            cardItem.remove();
            contadorDrops--;
            totalDropsSpan.innerText = contadorDrops;
            if (contadorDrops === 0 && mensajeVacio) {
                mensajeVacio.style.display = 'block';
            }
        });

        cardItem.appendChild(infoDiv);
        cardItem.appendChild(btnDelete);
        listaDrops.appendChild(cardItem);

        contadorDrops++;
        totalDropsSpan.innerText = contadorDrops;
    }
});
const lista = document.querySelector('#productos');
const estado = document.querySelector('#estado');
const boton = document.querySelector('#actualizar');

async function cargarProductos() {
  boton.disabled = true;
  lista.replaceChildren();
  estado.textContent = 'Cargando…';

  try {
    const respuesta = await fetch('/api/productos');
    if (!respuesta.ok) throw new Error();
    const productos = await respuesta.json();

    estado.textContent = productos.length ? '' : 'Todavía no hay productos.';
    for (const producto of productos) {
      const fila = document.createElement('li');
      fila.textContent = producto.nombre + ' — $' + producto.precio;
      lista.append(fila);
    }
  } catch {
    estado.textContent = 'No se pudo cargar la lista. Volvé a intentar.';
  } finally {
    boton.disabled = false;
  }
}

boton.addEventListener('click', cargarProductos);
cargarProductos();

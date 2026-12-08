
/* ===================================== */
/* BUSCADOR Y FILTROS DEL CATÁLOGO       */
/* ===================================== */

// Obtener el campo de búsqueda.
const buscador = document.getElementById("buscador");

// Obtener los filtros de categorías.
const filtros = document.querySelectorAll(".filtro");

// Obtener todas las tarjetas de productos.
const productos = document.querySelectorAll(".producto-card");

// Categoría seleccionada inicialmente.
let categoriaSeleccionada = "todos";

// Función para aplicar búsqueda y filtros simultáneamente.
function aplicarFiltros() {

    // Obtener el texto ingresado.
    const texto = buscador
        ? buscador.value.trim().toLowerCase()
        : "";

    // Recorrer todas las tarjetas.
    productos.forEach(producto => {

        // Obtener nombre del producto.
        const nombre = (
            producto.dataset.nombre ||
            producto.querySelector("h3")?.textContent ||
            ""
        ).trim().toLowerCase();

        // Obtener categoría del producto.
        const categoria = (
            producto.dataset.categoria || ""
        ).trim().toLowerCase();

        // Verificar coincidencia con la búsqueda.
        const coincideBusqueda = nombre.includes(texto);

        // Verificar coincidencia con la categoría.
        const coincideCategoria =
            categoriaSeleccionada === "todos" ||
            categoria === categoriaSeleccionada;

        // Mostrar u ocultar según ambas condiciones.
        producto.style.display =
            coincideBusqueda && coincideCategoria
                ? ""
                : "none";

    });

}

// Detectar cambios en el buscador.
if (buscador) {
    buscador.addEventListener("input", aplicarFiltros);
}

// Detectar selección de categorías.
filtros.forEach(filtro => {

    filtro.addEventListener("click", function(e) {

        e.preventDefault();

        // Guardar categoría seleccionada.
        categoriaSeleccionada = (
            filtro.dataset.filtro || "todos"
        ).trim().toLowerCase();

        // Aplicar búsqueda y categoría.
        aplicarFiltros();

    });

});

// Mostrar todos los productos al cargar.
aplicarFiltros();


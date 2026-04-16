let idEditar = null;


function mostrarClientes() {

    document.getElementById("contenido")
    .innerHTML = `

    <div class="panel">
    <h2>CLIENTES</h2>
    <div class="form">

        <input id="nombre" placeholder="Nombre">
        <input id="destino" placeholder="Destino">
        <input id="telefono" placeholder="Telefono">
        <input id="id_vuelos" placeholder="Id vuelo">
        <button id="btnGuardar" onclick="guardarCliente()">
         Guardar
         </button>

    </div>


    <table>
        <thead>
            <tr>

                <th>ID</th>
                <th>Nombre</th>
                <th>Destino</th>
                <th>Telefono</th>
                <th>Vuelo</th>
                <th>Acciones</th>

            </tr>
        </thead>
        <tbody id="tablaClientes">
        </tbody>
    </table>
    </div>

    `;
    listarClientes();
}



//CLIENTES
async function listarClientes() {

    const r = await fetch("/clientes");
    const data = await r.json();
    let tabla =
    document.getElementById("tablaClientes");
    tabla.innerHTML = "";
    data.forEach(c => {

        tabla.innerHTML += `

        <tr>

        <td>${c.id_clientes}</td>
        <td>${c.nombre}</td>
        <td>${c.destino}</td>
        <td>${c.telefono}</td>
        <td>${c.id_vuelos}</td>

        <td>

        <button onclick="editarCliente(
        ${c.id_clientes},
        '${c.nombre}',
        '${c.destino}',
        '${c.telefono}',
        '${c.id_vuelos}'
        )">Editar</button>

        <button onclick="eliminarCliente(${Number(c.id_clientes)})">
         Eliminar
         </button>
        </td>
        </tr>
        `;
    });

}


async function guardarCliente() {

    const nombre = document.getElementById("nombre").value;
    const destino = document.getElementById("destino").value;
    const telefono = document.getElementById("telefono").value;
    const id_vuelos = document.getElementById("id_vuelos").value;

    let url = "/clientes";
    let method = "POST";

    if (idEditar != null) {
        url = "/clientes/" + idEditar;
        method = "PUT";
    }

    const response = await fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre,
            destino,
            telefono,
            id_vuelos
        })
    });

    const data = await response.text();

    console.log("Respuesta:", data);

    idEditar = null;

    document.getElementById("nombre").value = "";
    document.getElementById("destino").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("id_vuelos").value = "";

    document.getElementById("btnGuardar").innerText = "Guardar";

    await listarClientes(); 
}

function editarCliente(id, nombre, destino, telefono, id_vuelos) {

    idEditar = parseInt(id); 

    document.getElementById("nombre").value = nombre;
    document.getElementById("destino").value = destino;
    document.getElementById("telefono").value = telefono;
    document.getElementById("id_vuelos").value = id_vuelos;

    document.getElementById("btnGuardar").innerText = "Actualizar";
}

async function eliminarCliente(id) {

    id = parseInt(id); 
    console.log("Eliminando ID:", id);
    const response = await fetch("/clientes/" + id, {
        method: "DELETE"
    });

    const data = await response.text();
    console.log("Respuesta:", data);

    await listarClientes();

}

// VUELOS

let idEditarVuelo = null;
function mostrarVuelos() {

    document.getElementById("contenido")
    .innerHTML = `

    <div class="panel">

    <h2>VUELOS</h2>

    <div class="form">

        <input id="id_clientes" placeholder="id_clientes">
        <input id="id_empleados" placeholder="id_empleados">
        <input id="id_rutas" placeholder="id_rutas">
        <input id="duracion" placeholder="duracion">
        <input type="date" id="fecha">
        <input type="time" id="hora">
        <button onclick="guardarVuelo()">
        Guardar
        </button>

    </div>


    <table>

        <thead>

        <tr>

        <th>ID</th>
        <th>Cliente</th>
        <th>Empleado</th>
        <th>Ruta</th>
        <th>Duracion</th>
        <th>Fecha</th>
        <th>Hora</th>
        <th>Acciones</th>

        </tr>
        </thead>
        <tbody id="tablaVuelos">
        </tbody>
    </table>
    </div>
    `;

    listarVuelos();
}


async function listarVuelos() {
    const r = await fetch("/vuelos");
    const data = await r.json();

    let tabla =
    document.getElementById("tablaVuelos");

    tabla.innerHTML = "";

    data.forEach(v => {

        tabla.innerHTML += `

        <tr>

        <td>${v.id_vuelos}</td>
        <td>${v.cliente}</td>
        <td>${v.empleado}</td>
        <td>${v.ruta}</td>
        <td>${v.duracion}</td>
        <td>${v.fecha.split("T")[0]}</td>
        <td>${v.hora.substring(0,5)}</td>

        <td>

        <button onclick="editarVuelo(
        ${v.id_vuelos},
        '${v.id_clientes}',
        '${v.id_empleados}',
        '${v.id_rutas}',
        '${v.duracion}',
        '${v.fecha.split("T")[0]}',
        '${v.hora}'
        )">

        Editar
        </button>
        <button onclick="eliminarVuelo(${v.id_vuelos})">
        Eliminar
        </button>
        </td>
        </tr>
        `;
    });
}

async function guardarVuelo() {

    const id_clientes = document.getElementById("id_clientes").value;
    const id_empleados = document.getElementById("id_empleados").value;
    const id_rutas = document.getElementById("id_rutas").value;
    const duracion = document.getElementById("duracion").value;
    let fecha = document.getElementById("fecha").value;
    let hora = document.getElementById("hora").value;

if (hora && hora.length === 5) {
    hora = hora + ":00";
}



    if (idEditarVuelo == null) {

        await fetch("/vuelos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id_clientes,
                id_empleados,
                id_rutas,
                duracion,
                fecha,
                hora
            })
        });

    } else {

        await fetch("/vuelos/" + idEditarVuelo, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id_clientes,
                id_empleados,
                id_rutas,
                duracion,
                fecha,
                hora
            })
        });

        idEditarVuelo = null;
    }

    listarVuelos();
}


function editarVuelo(id, id_clientes, id_empleados, id_rutas, duracion, fecha, hora) {

    idEditarVuelo = parseInt(id);

    document.getElementById("id_clientes").value = id_clientes;
    document.getElementById("id_empleados").value = id_empleados;
    document.getElementById("id_rutas").value = id_rutas;
    document.getElementById("duracion").value = duracion;
    document.getElementById("fecha").value = fecha;
    document.getElementById("hora").value = hora.substring(0,5);
}



async function eliminarVuelo(id) {

    await fetch("/vuelos/" + id, {
        method: "DELETE"
    });

    listarVuelos();
}

// RUTAS

let idEditarRuta = null;
function mostrarRutas() {

    document.getElementById("contenido")
    .innerHTML = `
    <div class="panel">

    <h2>RUTAS</h2>

    <div class="form">

        <input id="origen" placeholder="Origen">
        <input id="destinoRuta" placeholder="Destino">
        <input id="duracionRuta" placeholder="Duracion">
        <button onclick="guardarRuta()">
        Guardar
        </button>

    </div>

    <table>

    <thead>

    <tr>

    <th>ID</th>
    <th>Origen</th>
    <th>Destino</th>
    <th>Duracion</th>
    <th>Acciones</th>

    </tr>
    </thead>
    <tbody id="tablaRutas">
    </tbody>
    </table>
    </div>
    `;

    listarRutas();
}



async function listarRutas() {
    const r = await fetch("/rutas");
    const data = await r.json();

    let tabla =
    document.getElementById("tablaRutas");

    tabla.innerHTML = "";

    data.forEach(r => {

        tabla.innerHTML += `

        <tr>

        <td>${r.id_rutas}</td>
        <td>${r.origen}</td>
        <td>${r.destino}</td>
        <td>${r.duracion}</td>

        <td>

        <button onclick="editarRuta(
        ${r.id_rutas},
        \`${r.origen}\`,
        \`${r.destino}\`,
        \`${r.duracion}\`
        )">
        Editar
        </button>

        <button onclick="eliminarRuta(
        ${r.id_rutas}
        )">
        Eliminar
        </button>
        </td>
        </tr>
        `;
    });

}


async function guardarRuta() {

    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destinoRuta").value;
    const duracion = document.getElementById("duracionRuta").value;

    if (idEditarRuta == null) {

        await fetch("/rutas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                origen,
                destino,
                duracion
            })
        });

    } else {

        await fetch("/rutas/" + idEditarRuta, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                origen,
                destino,
                duracion
            })
        });

        idEditarRuta = null;
    }

    listarRutas();
}


function editarRuta(
id,
origen,
destino,
duracion
) {

    idEditarRuta = id;

    document.getElementById("origen").value = origen;
    document.getElementById("destinoRuta").value = destino;
    document.getElementById("duracionRuta").value = duracion;

}


async function eliminarRuta(id) {

    await fetch("/rutas/" + id, {
        method: "DELETE"
    });

    listarRutas();
}

// EMPLEADOS

let idEditarEmpleado = null;

function mostrarEmpleados() {

    document.getElementById("contenido")
    .innerHTML = `

    <div class="panel">

    <h2>EMPLEADOS</h2>

    <div class="form">

        <input id="nombreEmp" placeholder="Nombre">
        <input id="cargoEmp" placeholder="Cargo">
        <input id="telefonoEmp" placeholder="Telefono">
        <input id="disponibilidadEmp" placeholder="Disponibilidad">
        <button onclick="guardarEmpleado()">
        Guardar
        </button>

    </div>


    <table>

        <thead>

        <tr>

        <th>ID</th>
        <th>Nombre</th>
        <th>Cargo</th>
        <th>Telefono</th>
        <th>Disponibilidad</th>
        <th>Acciones</th>

        </tr>
        </thead>
        <tbody id="tablaEmpleados">
        </tbody>
    </table>
    </div>
    `;

    listarEmpleados();

}


async function listarEmpleados() {

    const r = await fetch("/empleados");
    const data = await r.json();

    let tabla =
    document.getElementById("tablaEmpleados");

    tabla.innerHTML = "";

    data.forEach(e => {

        tabla.innerHTML += `

        <tr>

        <td>${e.id_empleados}</td>
        <td>${e.nombre}</td>
        <td>${e.cargo}</td>
        <td>${e.telefono}</td>
        <td>${e.disponibilidad}</td>

        <td>

        <button onclick="editarEmpleado(
        ${e.id_empleados},
        \`${e.nombre}\`,
        \`${e.cargo}\`,
        \`${e.telefono}\`,
        \`${e.disponibilidad}\`
        )">
        Editar
        </button>

        <button onclick="eliminarEmpleado(
        ${e.id_empleados}
        )">
        Eliminar
        </button>
        </td>
        </tr>
        `;
    });

}


async function guardarEmpleado() {

    const nombre = document.getElementById("nombreEmp").value;
    const cargo = document.getElementById("cargoEmp").value;
    const telefono = document.getElementById("telefonoEmp").value;
    const disponibilidad = document.getElementById("disponibilidadEmp").value;

    if (idEditarEmpleado == null) {

        await fetch("/empleados", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre,
                cargo,
                telefono,
                disponibilidad
            })
        });

    } else {

        await fetch("/empleados/" + idEditarEmpleado, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre,
                cargo,
                telefono,
                disponibilidad
            })
        });

        idEditarEmpleado = null;
    }

    listarEmpleados();
}


function editarEmpleado(
id,
nombre,
cargo,
telefono,
disponibilidad
) {

    idEditarEmpleado = id;

    document.getElementById("nombreEmp").value = nombre;
    document.getElementById("cargoEmp").value = cargo;
    document.getElementById("telefonoEmp").value = telefono;
    document.getElementById("disponibilidadEmp").value = disponibilidad;

}


async function eliminarEmpleado(id) {

    await fetch("/empleados/" + id, {
        method: "DELETE"
    });

    listarEmpleados();
}
const boton = document.getElementById("calcularBtn");
const resultado = document.getElementById("resultado");
const errores = document.getElementById("errores");

boton.addEventListener("click", calcularDistribucion);

function calcularDistribucion() {

    errores.innerHTML = "";
    resultado.classList.add("oculto");

    const cliente = document.getElementById("cliente").value.trim();
    const presupuesto = Number(document.getElementById("presupuesto").value);

    let listaErrores = [];

    if (cliente === "") {
        listaErrores.push("El nombre del cliente no puede estar vacío.");
    }

    if (presupuesto <= 0 || isNaN(presupuesto)) {
        listaErrores.push("El presupuesto total debe ser mayor que 0.");
    }

    const filas = document.querySelectorAll(".canal:not(.encabezado)");

    let sumaPorcentajes = 0;
    let datosCanales = [];

    filas.forEach((fila, index) => {

        const nombre = fila.querySelector(".nombre").value.trim();
        const porcentaje = Number(fila.querySelector(".porcentaje").value);
        const cpc = Number(fila.querySelector(".cpc").value);

        if (nombre === "") {
            listaErrores.push(`El nombre del canal ${index + 1} está vacío.`);
        }

        if (porcentaje < 0 || porcentaje > 100 || isNaN(porcentaje)) {
            listaErrores.push(`El % del canal ${index + 1} debe estar entre 0 y 100.`);
        }

        if (cpc <= 0 || isNaN(cpc)) {
            listaErrores.push(`El CPC del canal ${index + 1} debe ser mayor que 0.`);
        }

        sumaPorcentajes += porcentaje;

        datosCanales.push({
            nombre,
            porcentaje,
            cpc
        });
    });

    if (sumaPorcentajes !== 100) {
        listaErrores.push(`Los porcentajes deben sumar 100% (actual: ${sumaPorcentajes}%)`);
    }

    if (listaErrores.length > 0) {
        errores.innerHTML = listaErrores.join("<br>");
        return;
    }

    let totalClics = 0;

    datosCanales.forEach(canal => {

        canal.monto = presupuesto * (canal.porcentaje / 100);
        canal.clics = canal.monto / canal.cpc;

        totalClics += canal.clics;
    });

    let maxClics = Math.max(...datosCanales.map(c => c.clics));

    let html = `
        <h3>Resultados para ${cliente}</h3>

        <table>
            <tr>
                <th>Canal</th>
                <th>Monto Invertido</th>
                <th>Clics</th>
                <th>Categoría</th>
            </tr>
    `;

    datosCanales.forEach(canal => {

        let porcentajeClics = (canal.clics / totalClics) * 100;
        let categoria = "";

        if (porcentajeClics > 50) {
            categoria = "Canal Estrella";
        }
        else if (porcentajeClics >= 20) {
            categoria = "Canal Principal";
        }
        else if (porcentajeClics >= 10) {
            categoria = "Canal Secundario";
        }
        else {
            categoria = "Canal Marginal";
        }

        const claseEspecial = canal.clics === maxClics ? "estrella" : "";

        html += `
            <tr class="${claseEspecial}">
                <td>${canal.nombre}</td>
                <td>$${canal.monto.toLocaleString('es-CL')}</td>
                <td>${Math.round(canal.clics)}</td>
                <td>${categoria}</td>
            </tr>
        `;
    });

    html += `
        </table>

        <p style="margin-top:20px; font-weight:bold;">
            Total de clics del mes: ${Math.round(totalClics)}
        </p>
    `;

    resultado.innerHTML = html;
    resultado.classList.remove("oculto");
}
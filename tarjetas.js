

function crearTarjetas() {
    let contenido = "";
    let divTarjetas = document.getElementById("divTarjetas");

    let txtDesde = document.getElementById("txtDesde");
    let txtHasta = document.getElementById("txtHata");

    let desde = Number(txtDesde.value);
    let hasta = Number(txtHasta.value);

    for (let i = desde; i <= hasta; i++) {
        contenido = contenido + "<div class='item'>" + i + "</div>";
    }

    divTarjetas.innerHTML = contenido;
}
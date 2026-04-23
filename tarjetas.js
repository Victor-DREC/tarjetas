function crearTarjetas() {
    let contenido = "";
    let divTarjetas = document.getElementById("divTarjetas");

    let desde = Number(document.getElementById("txtDesde").value);
    let hasta = Number(document.getElementById("txtHata").value);
    let salto = Number(document.getElementById("txtSalto").value);

    if (salto <= 0) {
        salto = 1; 
    }

    for (let i = desde; i <= hasta; i += salto) {
        contenido = contenido + "<div class='item'>" + i + "</div>";
    }

    divTarjetas.innerHTML = contenido;
}
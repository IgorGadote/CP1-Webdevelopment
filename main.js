function calcular() {

    // pegar os valores
    let horaIni = parseInt(document.getElementById("horaIni").value);
    let minIni = parseInt(document.getElementById("minIni").value);
    let horaFim = parseInt(document.getElementById("horaFim").value);
    let minFim = parseInt(document.getElementById("minFim").value);
    let erro = document.getElementById("erro");

    erro.innerHTML = ""; // limpar o erro

    // validar
    if (isNaN(horaIni) || isNaN(minIni) || isNaN(horaFim) || isNaN(minFim)) {
        erro.innerHTML = "Digite apenas números!";
        return;
    }
    if (horaIni < 0 || horaIni > 23 || horaFim < 0 || horaFim > 23) {
        erro.innerHTML = "Horas devem ser entre 0 e 23.";
        return;
    }
    if (minIni < 0 || minIni > 59 || minFim < 0 || minFim > 59) {
        erro.innerHTML = "Minutos devem ser entre 0 e 59.";
        return;
    }

    // transformar em minutos
    let inicio = horaIni * 60 + minIni;
    let fim = horaFim * 60 + minFim;

    // caso passe da meia-noite
    if (fim < inicio) {
        fim = fim + 24 * 60;
    }

    let duracao = fim - inicio;

    let horas = Math.floor(duracao / 60);
    let minutos = duracao % 60;

    // colocar zero na frente caso for menor que 10
    if (horas < 10) {
        horas = "0" + horas;
    }
    if (minutos < 10) {
        minutos = "0" + minutos;
    }

    // mostrar resultado
    document.getElementById("horas").innerHTML = horas;
    document.getElementById("minutos").innerHTML = minutos;

}

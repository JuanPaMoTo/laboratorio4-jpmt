function encriptar()
{
    let e = 0;
    let n = 0;
    let textoE = "";

    textoE = document.getElementById("textoE").value;
    document.getElementById("rta").innerHTML = "El texto a cifrar: " + textoE;

    e = Number(document.getElementById("valore").value);
    document.getElementById("rta").innerHTML += "<br>Valor e: " + e;

    n = Number(document.getElementById("valorn").value);
    document.getElementById("rta").innerHTML += "<br>Valor n: " + n;
}
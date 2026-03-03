function calcularEOQ(){
let D = parseFloat(document.getElementById("D").value);
let S = parseFloat(document.getElementById("S").value);
let H = parseFloat(document.getElementById("H").value);

if(!D || !S || !H){
alert("Complete todos los campos");
return;
}

let eoq = Math.sqrt((2*D*S)/H);

document.getElementById("resultadoEOQ").innerText =
"EOQ: " + eoq.toFixed(2);

document.getElementById("kpiEOQ").innerText = eoq.toFixed(2);
}
function calcularCalidad(){
let media = parseFloat(document.getElementById("mediaProceso").value);
let sigma = parseFloat(document.getElementById("desviacionProceso").value);
let LSL = parseFloat(document.getElementById("LSL").value);
let USL = parseFloat(document.getElementById("USL").value);

if(!media || !sigma || !LSL || !USL){
alert("Complete todos los campos");
return;
}

let cp = (USL-LSL)/(6*sigma);
let cpk = Math.min((USL-media)/(3*sigma),(media-LSL)/(3*sigma));

document.getElementById("resultadoCalidad").innerText =
"Cp: "+cp.toFixed(2)+" | Cpk: "+cpk.toFixed(2);
}
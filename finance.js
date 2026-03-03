function calcularFinanzas(){
let inversion = parseFloat(document.getElementById("inversion").value);
let tasa = parseFloat(document.getElementById("tasa").value)/100;
let flujos = document.getElementById("flujos").value.split(",").map(Number);

if(!inversion || !tasa || flujos.length === 0){
alert("Complete todos los campos");
return;
}

let van = -inversion;

for(let i=0;i<flujos.length;i++){
van += flujos[i]/Math.pow(1+tasa,i+1);
}

let tir = calcularTIR([-inversion, ...flujos]);

document.getElementById("resultadoFinanzas").innerText =
"VAN: "+van.toFixed(2)+" | TIR: "+(tir*100).toFixed(2)+"%";

document.getElementById("kpiVAN").innerText = van.toFixed(2);
document.getElementById("kpiTIR").innerText = (tir*100).toFixed(2);
}

function calcularTIR(flujos){
let tasa = 0.1;

for(let i=0;i<1000;i++){
let van = 0;
for(let j=0;j<flujos.length;j++){
van += flujos[j]/Math.pow(1+tasa,j);
}
tasa = tasa - van/10000;
}

return tasa;
}
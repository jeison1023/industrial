let chart;

function calcularEstadistica(){
let datos = document.getElementById("datos").value.split(",").map(Number);

let suma = datos.reduce((a,b)=>a+b,0);
let media = suma/datos.length;
let varianza = datos.reduce((a,b)=>a+Math.pow(b-media,2),0)/datos.length;
let desviacion = Math.sqrt(varianza);

document.getElementById("resultadoStats").innerText =
"Media: "+media.toFixed(2)+" | Desviación: "+desviacion.toFixed(2);

let ctx = document.getElementById("grafico").getContext("2d");

if(chart) chart.destroy();

chart = new Chart(ctx,{
type:"line",
data:{
labels: datos.map((_,i)=>"Dato "+(i+1)),
datasets:[{
label:"Datos",
data: datos,
fill:false
}]
}
});
}
//Para correr el codigo es node tarea.js
let piezas = [
    { correlativo: 0, nombre: " Pieza 1"},
    { correlativo: 1, nombre: " Pieza 9"},
    { correlativo: 2, nombre: " Pieza 7"},
    { correlativo: 3, nombre: " Pieza 1"},
    { correlativo: 4, nombre: " Pieza 2"},
    { correlativo: 5, nombre: " Pieza 1"},
    { correlativo: 6, nombre: " Pieza 2"}, 
    { correlativo: 7, nombre: " Pieza 1"}, 
    { correlativo: 8, nombre: " Pieza 7"}, 
    { correlativo: 8, nombre: " Pieza 1"},
    { correlativo: 10, nombre: " Pieza 11"},
    { correlativo: 11, nombre: " Pieza 1"},
    { correlativo: 12, nombre: " Pieza 3"}
]


let favorita = {nombre: " Pieza 7"};
//tener ojo con que sea el mismo nombre, no es lo mismo "Pieza 7" que " Pieza 7"

//Para verificar correlativos únicos
let conteocorr = {}

let piezasUnicas = [];

piezas.forEach(pieza => {
    if (!conteocorr[pieza.correlativo]) {
        conteocorr[pieza.correlativo] = true;
        piezasUnicas.push(pieza);
    }
});

//console.log(piezasUnicas)
//ahora utilizo este valor en mi función

let arr_resultados = []

function contar(piezasUnicas, favorita){

    let conteo= {}
    //conteo inicial
    piezasUnicas.forEach(pieza => {
        if (conteo[pieza.nombre]){
            conteo[pieza.nombre]= conteo[pieza.nombre]+1;
        } else {
            conteo[pieza.nombre]= 1;
        }
    })
    //Aquí si no se da la pieza favorita se ingresa con un 0 ya que fue 0 veces mencionada
    if (favorita.nombre in conteo){
    }
    else {
        conteo[favorita.nombre]= 0;
    }
    //console.log(conteo)

    //paso 1: descuento 10%
    for (let pieza in conteo){
        if (pieza !== favorita.nombre){
            conteo[pieza]= Math.trunc(conteo[pieza]*0.9)
            // Aquí utilicé https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Math/trunc para ver como truncar el valor
        }
    }
    //console.log(conteo)

    //paso 2: suma si alguno es divisible por 5
    for (let pieza in conteo){
        if (pieza !== favorita.nombre){
            if (conteo[pieza] % 5 == 0 && conteo[pieza]>=5){
                conteo[favorita.nombre] += 1;
            }
        }
    } 
    //console.log(conteo)


    //paso 3: cambio valores si hay algún elemento mayor al favorito
    piezamayor = null
    numeromayor = -1
    for (let pieza in conteo){
        if (pieza !== favorita.nombre){
            if (conteo[pieza] > numeromayor) { 
                piezamayor = pieza;
                numeromayor = conteo[pieza];
            }
        }
    }
    //console.log(piezamayor, numeromayor)
    if (numeromayor>conteo[favorita.nombre]){
        valor = conteo[favorita.nombre]
        conteo[favorita.nombre]=conteo[piezamayor]
        conteo[piezamayor] = valor
    }
    //console.log(conteo)
    

    //paso 4: sumar si hay empate, solo podrá existir un empate ya que en el paso 3 ya hice cambio al numero mayor
    empate = 0
    for (let pieza in conteo) {
        if (pieza !== favorita.nombre){
            if (conteo[pieza]==conteo[favorita.nombre]){
                //console.log(empate)
                if (empate == 0){
                conteo[favorita.nombre] += 3
                empate += 1
                }   
            }
        }
    }
    //console.log(conteo)

    //Paso 5: anular si favorito es 0 o imprimir resultado
    if (conteo[favorita.nombre]==0){
        console.log("Contabilización anulada, se debe repetir")
    }
    else{
        for (let pieza in conteo){
            arr_resultados.push({pieza: pieza, total:conteo[pieza]})
        }
        arr_resultados.sort((a, b) => b.total - a.total);
        //aquí utilicé https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/sort para ver como ordenar los valores
        arr_resultados.forEach(item => {
            console.log(`${item.pieza}: ${item.total}`);
        });
    }
}

contar(piezasUnicas, favorita)
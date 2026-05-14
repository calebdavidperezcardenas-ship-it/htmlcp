
function calcular(){

    let valoruno = parseInt(document.querySelector("#valor1").value)

    let valordos = parseInt(document.querySelector("#valor2").value)

    let opcion = (document.querySelector("#option").value)

    let resultado

    if(opcion === "+"){

        resultado = valoruno + valordos

    }

    if(opcion === "-"){

        resultado = valoruno - valordos

    }

    if(opcion === "*"){

        resultado = valoruno * valordos

    }

    if(opcion === "/"){

        resultado = valoruno / valordos

    }

    document.getElementById("demo").innerHTML = resultado

}
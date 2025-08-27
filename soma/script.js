function soma() {
    a=Number(document.getElementById("num1").value)
    b=Number(document.getElementById("num2").value)
    document.getElementById("resultadosoma").innerHTML = "O resultado da soma é: " + ( a + b);
     const y = document.querySelector(".divConsole");
     y.style.backgroundColor = "yellow";
    document.getElementById("divsoma").style.backgroundColor = "yellow";
}

function subtrair(){
    a=Number(document.getElementById("num3").value)
    b= Number(document.getElementById("num4").value)    
    document.getElementById("resultadosubtracao").innerHTML = "O resultado da subtracao é: " + (a - b); 
    document.getElementById("divsubtracao").style.backgroundColor = "orange";
    }

function multiplicar (){
    a=Number(document.getElementById("num5").value)
    b=Number(document.getElementById("num6").value)
    document.getElementById("resultadomultiplicacao").innerHTML = `O resultado da multiplicação e: ${a * b}`
    document.getElementById("divmultiplicacao").style.backgroundColor = "lightgreen"
}

function dividir(){
    a=Number(document.getElementById("num7").value)
    b=Number(document.getElementById("num8").value)
    if (b == 0){
        document.getElementById("resultadodivisao").innerHTML = "Erro! Não é possível dividir por zero."
    }
    else {
    document.getElementById("resultadodivisao").innerHTML = `O resultado da divisão é: ${a / b}`
    document.getElementById("divdivisao").style.backgroundColor = "red"
}
}


function reiniciar(texto) 

{   switch(texto) {
    case "subtrair":
        document.getElementById("num3").value = ""
        document.getElementById("num4").value = ""
        document.getElementById("resultadosubtracao").innerHTML = ""
        document.getElementById("divsubtracao").style.backgroundColor = "aqua"
            break;    
    case "soma":
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("resultadosoma").innerHTML = "";
    document.querySelector(".divConsole").style.backgroundColor = "aqua";
          break;
    case "multiplicar":
        document.getElementById("num5").value = ""
        document.getElementById("num6").value = ""
        document.getElementById("resultadomultiplicacao").innerHTML = ""
        document.getElementById("divmultiplicacao").style.backgroundColor = "aqua"
            break;
    case "dividir": 
        document.getElementById("num7").value = ""
        document.getElementById("num8").value = ""
        document.getElementById("resultadodivisao").innerHTML = ""
        document.getElementById("divdivisao").style.backgroundColor = "aqua"
            break;}

    


}   
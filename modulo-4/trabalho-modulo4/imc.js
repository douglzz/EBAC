function calcularPeso() {
  //entrada de dados
  let altura = parseFloat(document.getElementById("altura").value);
  let peso = parseFloat(document.getElementById("peso").value);
  //processamento
  let imc = peso / (altura * altura);

  let classificacao;
  if (imc <= 18.50) {
    classificacao = "Abaixo do peso";
    
  } else if (imc >= 18.51 && imc <= 25) {
    classificacao = "Saudavel";
    
  } else if (imc > 25) {
    classificacao = "Acima do peso";
    
  } else {
    classificacao = "Abaixo do peso";
  }
  
  //saída
  document.getElementById("resultadoIMC").textContent = "Resultado do IMC: " + imc.toFixed(2);
  document.getElementById("classificacao").textContent = "Classificação do IMC: " + classificacao;
}
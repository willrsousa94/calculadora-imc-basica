//Primeiro fiz uma função pra calcular o IMC

function IMC(peso, altura) {
  return peso / (altura * altura);
}

//APós isso criei outra função pra classificar, decidi separar pra não ficar muita coisa escrita em uma função só.

function classificarIMC(imc) {
  if (imc < 18.5) {
    return "peso baixo";
  } else if (imc < 24.9) {
    return "peso bom";
  } else if (imc < 29.9) {
    return "sobrepeso";
  } else if (imc < 34.9) {
    return "obesidade grau I";
  } else if (imc < 39.9) {
    return "obesidade grau II";
  } else {
    return "obesidade grau III";
  }
}

//Evento para o clique, permitindo fazer todo o cálculo.

document.querySelector("#calc").addEventListener("click", function (e) {
  //Pegando os valores da página no momento do clique
  let peso = Number(document.querySelector("#peso").value.replace(",", "."));
  let altura = Number(
    document.querySelector("#altura").value.replace(",", ".")
  );

  //Adicionando o valor no texto

  document.querySelector("#imc-value").textContent =
    "Valor do IMC: " + IMC(peso, altura);
  document.querySelector("#imc-result").textContent =
    "Classificação do IMC: " + classificarIMC(IMC(peso, altura));

  //após ser enviado, os campos serão resetados com o reset().
  document.querySelector(".imc-form").reset();
});

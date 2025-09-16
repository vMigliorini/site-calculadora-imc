const input_peso = document.getElementById("input-peso")
const input_altura = document.getElementById("input-altura")
const botao_calcular = document.getElementById("botao-calcular")

botao_calcular.addEventListener('click', () => {
    const peso = parseFloat(input_peso.value)
    const altura = parseFloat(input_altura.value)
    const resultado = calculo_imc(peso, altura)

    const resultado_imc = resultado.imc
    const resultado_classificacao = resultado.classificacao

    var template = `
                        <div class="resultado-imc-wrap">
                            <div class="resultado-imc">
                                <div class="valor-imc">
                                    ${(resultado.imc).toFixed(1)}
                                </div>
                                <div class="descricao-valor-imc">
                                    seu IMC
                                </div>
                            </div>
                            <div class="classificacao-imc">
                                ${resultado.classificacao}
                            </div>
                        </div>
                        <div class="link-estudos-imc">
                            <a href="https://unbciencia.unb.br/biologicas/61-educacao-fisica/684-estudo-atesta-validade-do-imc-como-metodo">link para pesquisa sobre o IMC</a>
                            <i class="fa-solid fa-link"></i>
                        </div>`

    document.getElementById("resultado").innerHTML = template
})

function calculo_imc(peso, altura){
    const imc = peso / (altura * altura)
    let classificacao = ""

    if (imc < 18.5) {
        classificacao = "Ops, você está abaixo do peso"
    } else if (imc < 24.99) {
        classificacao = "Parabéns! você está com o peso normal"
    } else if (imc < 29.9) {
        classificacao = "Ops, você está acima do peso"
    } else if (imc < 35) {
        classificacao = "Cuidado! você tem obesidade"
    } else {
        classificacao = "Cuidado! Você apresenta obesidade extrema"
    }

    return {imc: imc, classificacao: classificacao}
}

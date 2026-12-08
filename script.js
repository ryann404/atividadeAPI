const input = document.getElementById('inputCNPJ')
const btnEnviar = document.getElementById('btnSubmit')
const btnLimpar = document.getElementById('btnLimpar')

btnEnviar.addEventListener('click', event => {
    event.preventDefault()

    const cnpj = input.value.trim()

    if (cnpj.length !== 14) {
        alert('O CNPJ precisa ter 14 dígitos.')
        return
    }

    const url = `https://brasilapi.com.br/api/cnpj/v1/${cnpj}`

    fetch(url)
    .then(response => {
        if (!response.ok) {
            nomeEmpresa.innerText = ''
            alert(`CNPJ não encontrado (status ${response.status}`)
            return
        }

        response.json().then(data => {
            colocarTexto(data)
        })
    })
    .catch(erro => {
        console.error(erro)
        nomeEmpresa.textContent = ''
    })
})

btnLimpar.addEventListener('click', () => {
    input.value = ''
    nomeEmpresa.textContent = ''
})

function colocarTexto(data) {
    nomeEmpresa.textContent = "Nome: " + data.razao_social
    nomeMunicipio.textContent = "Município: " + data.municipio
    nomeBairro.textContent = "Bairro: " + data.bairro
}
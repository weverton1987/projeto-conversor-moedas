const form = document.querySelector('#converterForm')
const amount = document.querySelector('#amount')
const fromCurrency = document.querySelector('#fromCurrency')
const convertedAmount = document.querySelector('#convertedAmount')
const toCurrency = document.querySelector('#toCurrency')
const loading = document.querySelector('.loading')
const result = document.querySelector('.result')
const error = document.querySelector('.error')

const API_URL = 'https://api.exchangerate-api.com/v4/latest/'

async function convertMoney() {
    loading.style.display = 'block'
    result.style.display = 'none'
    error.style.display = 'none'

    try {
        const response = await fetch(API_URL + fromCurrency.value)
        const data = await response.json()
        const rate = data.rates[toCurrency.value]
        const convertedValue = (amount.value * rate).toFixed(2)
        convertedAmount.value = convertedValue

        result.style.display = 'block'


        result.innerHTML = `
        <div class="a">${amount.value} ${fromCurrency.value} = ${convertedAmount.value} ${toCurrency.value}</div>
        <div class="b">Taxa de 1 ${fromCurrency.value} = ${rate} ${toCurrency.value}</div>
        `

    } catch (err) {
        error.style.display = 'block'
        error.innerHTML = `Falha ao converter moeda, tente novamente!`
    }

    loading.style.display = 'none'
}

form.addEventListener('submit', e => {
    e.preventDefault()
    convertMoney()
})
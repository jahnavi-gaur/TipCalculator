const amountBox = document.getElementById('amount')
const tipBox = document.getElementById('percentage')
const btn = document.querySelector('.btn')
const output = document.getElementById('output')

btn.addEventListener('click',()=>{
    const amount = Number(amountBox.value)
    const tip = Number(tipBox.value)
    const total = amount + (amount*tip/100)
    output.textContent = total
})


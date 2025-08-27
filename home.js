const validPin=1234;
//add money feature
document.getElementById('add-money-btn').addEventListener('click',function(e){
    e.preventDefault()
    const bank=document.getElementById('bank').value
    const accountNumber=document.getElementById('account-number').value
    const amount=parseInt(document.getElementById('add-amount').value)
    const pin=parseInt(ocument.getElementById('add-pin').value)
    console.log(bank,accountNumber,amount,pin)
    const availableBalance=parseInt(document.getElementById('available-balance').innerText)
    if(accountNumber.length<11){
        alert('provide a valid number')
        return;
    }
    if(pin != validPin){
        alert('please provide a valid pin');
        return;
    }
    console.log(availableBalance)
    const newBalance=amount+availableBalance
    document.getElementById('available-balance').innerText=newBalance

})
//cash out money feature

document.getElementById('withdraw-btn').addEventListener('click',function(e){
    e.preventDefault()
    //console.log('hurralsfl;la;l')
    const amount=parseInt(document.getElementById('withdraw-amount').value)
    const availableBalance = parseInt(document.getElementById('available-balance').innerText)
    const newBalance=availableBalance-amount
    document.getElementById('available-balance').innerText=newBalance
    
})









//toggling feature
document.getElementById('add-button').addEventListener('click',function(){
    document.getElementById('cash-out-parent').style.display = 'none'
    document.getElementById('add-money-parent').style.display='block'
})
document.getElementById('cash-out-button').addEventListener('click',function(){
    document.getElementById('add-money-parent').style.display='none'
    document.getElementById('cash-out-parent').style.display='block'
    
})
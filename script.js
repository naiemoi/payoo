//console.log('hello arefyou ready');
//login buttton functionmality
document.getElementById('loginButton').addEventListener('click',function(event){
    event.preventDefault()
    //console.log('all are ok');
    const mobileNumber = 1946871580
    const pinNumber = 1234
    const mobileNumberValue=document.getElementById('mobile-number').value
    const mobileNumberValueConverted=parseInt(mobileNumberValue)
    const pinNumberValue=document.getElementById('pin-number').value
    const pinNumberValueConverted=parseInt(pinNumberValue)
    console.log(mobileNumberValueConverted,pinNumberValueConverted)
    if(mobileNumberValueConverted===mobileNumber && pinNumberValueConverted===pinNumber){
        //console.log("congratulaltions")
        window.location.href="./home.html"
    }
    else{
        alert('invalid credential')
    }
})
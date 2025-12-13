let form = document.getElementById('form')
let bodytype = document.getElementById('bodytype')
let userheigth = document.getElementById('userheight')
let skintype = document.getElementById('skintype')
let userage = document.getElementById('userage')

form.addEventListener('submit',(e)=>{
    e.preventDefault()
    console.log(bodytype.value)
    console.log(userheight.value);
    console.log(userage.value);
    console.log(skintype.value);
    
    
    bodytype.value= "Please select an option"
    userheigth.value= ""
    skintype.value= "Please select an option"
    userage.value = ""
})
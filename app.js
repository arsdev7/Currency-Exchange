
// html elements
let btn = document.querySelector("form button");
let fromCurr=document.querySelector(".from select");
let toCurr = document.querySelector(".to select");
let msg=document.querySelector(".msg");
// Url
const baseUrl=`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json`

// Country List 
// for (code in countryList){
//     console.log(code)
// }

// Adding the code.js country list in our options
const dropdown=document.querySelectorAll(".dropdown select");
for (let select of dropdown){
    for (let code in countryList){
        newOption=document.createElement("option")
        newOption.innerText=code;
        newOption.value=code;
        if(select.name==="from" && code==="USD"){
            newOption.selected="selected"
        }else if(select.name==="to" && code=="INR"){
            newOption.selected="selected"
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })
}

// Chnaging the flag

const updateFlag=(element)=>{
    let countrycode=countryList[element.value];
    newImgUrl=`https://flagsapi.com/${countrycode}/flat/64.png`;
    let img=element.parentElement.querySelector("img")
    img.src=newImgUrl;
}


// click logic

btn.addEventListener("click", (evt)=>{
    evt.preventDefault();
    updateExchangeRate()
})

const updateExchangeRate= async ()=>{
    let amount=document.querySelector(".amount input")
    let amtval=amount.value;
    if(amtval==="" || amtval<0){
        amtval=1;
        amount.value=1;
    }
    console.log(amtval);
    newBaseUrl=`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurr.value.toLowerCase()}.json`;
    let response= await fetch(newBaseUrl);
    let data = await response.json()
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()]
    console.log(rate);
    let finalAmount=amtval*rate
    msg.innerText=`${amtval} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`
} 

// when page load by default work 
window.addEventListener("load",()=>{
    updateExchangeRate();
})
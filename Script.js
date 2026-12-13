
//financiall details variables
let storageCheck = JSON.parse(localStorage.getItem("financialData"))

let balance;

let financialData = storageCheck? storageCheck : [];

let activeUser = JSON.parse(localStorage.getItem("activeUser"))

let activeFinancialData = financialData.filter(user => user.user === activeUser.email)

let welcomeText = document.getElementById("welcomeText")

welcomeText.innerHTML = `Welcome, ${activeUser.fullName}`




    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarMenu = document.querySelector('#navbarMenu');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            bsCollapse.hide();
        });
    });


// Displaying savings, expenses, income and balance.
function displayFinancialStatus(){//

let savings = activeFinancialData.filter(record => record.type === 'savings')

let savingsDisplay = document.getElementById("savings-value")

let saveAmount = 0;

savings.forEach((item,index)=>{
saveAmount = saveAmount + Number(item.amount)
 
})
savingsDisplay.innerHTML = saveAmount



//for income

let income = activeFinancialData.filter(record => record.type === 'income')

let incomeDisplay = document.getElementById("income-value")

let incomeAmount=0;

income.forEach((item,index)=>{
incomeAmount = incomeAmount + Number(item.amount)
 
})
incomeDisplay.innerHTML = incomeAmount



//for expenses

let expenses = activeFinancialData.filter(record => record.type === 'expenses')

let expensesDisplay = document.getElementById("expenses-value")

let expensesAmount=0;

expenses.forEach((item,index)=>{
expensesAmount = expensesAmount + Number(item.amount)
 
})
expensesDisplay.innerHTML = expensesAmount


//for balance

let balanceDisplay = document.getElementById("balance-value")

  
  balance = incomeAmount - expensesAmount - saveAmount

balanceDisplay.innerHTML = balance
}

// saving new financial record

let form = document.getElementById("form")

const save = document.getElementById("save")

const recordType = document.getElementById("selectRecordType")

const recordAmount = document.getElementById("recordAmount")

const recordDescription = document.getElementById("recordDescription")

form.addEventListener("submit",function(e){
e.preventDefault();
 let recordTypeValue = recordType.value;
 
 let recordAmountValue = recordAmount.value;
 
 let recordDescriptionValue = recordDescription.value

 let check = recordTypeValue !="" && recordDescriptionValue != ""


let now = new Date();

let dateTime = now.toLocaleString("en-NG", {
    dateStyle: "long",
    timeStyle: "short"
});

console.log(dateTime)


 
 if(check){
  
 let currentObject = {
   description : recordDescriptionValue,
  amount :recordAmountValue,
  type: recordTypeValue,
  user:activeUser.email,
  time: dateTime,
 }
if(recordType.value==='saving' || recordType.value=== "expenses"){
 let check = balance - Number(recordAmount.value)

  if(check<0){

   alert("Insufficient funds")
  }else{

   financialData.push(currentObject)

activeFinancialData = financialData.filter(user => user.user === activeUser.email)

   
  localStorage.setItem("financialData", JSON.stringify(financialData))

 
  }
  
}else {

 financialData.push(currentObject)

 activeFinancialData = financialData.filter(user => user.user === activeUser.email)
 
  localStorage.setItem("financialData", JSON.stringify(financialData))
}
  
 }
tableValue();
displayFinancialStatus();
 form.reset()
})

console.log(financialData)
// start of script to make nav bar collapse

//calling display function
displayFinancialStatus();

//adding history 
const table = document.getElementById('table')
function tableHead(){
  let tr = document.createElement("tr")
 
 let th1 = document.createElement("th")
 
 let th2 = document.createElement("th")
 
 let th3 = document.createElement("th")
 
 let th4 = document.createElement("th")
 let th5 = document.createElement("th")
 
 th1.textContent = "S/N"
 th2.textContent = "Description"
 th3.textContent = "Type of transaction"
 th4.textContent = "Amount in Naira"
 th5.textContent = "Date/Time"

 tr.appendChild(th1)
 tr.appendChild(th2)
 tr.appendChild(th3)
 tr.appendChild(th4)
 tr.appendChild(th5)
 table.append(tr)
}


//adding table values
function tableValue(){

 table.innerHTML=""
 tableHead();
 
 activeFinancialData.forEach((item,index)=>{

let tr = document.createElement("tr")
  
let td1 = document.createElement("td")
  
let td2 = document.createElement("td")
  
let td3 = document.createElement("td")
  
let td4 = document.createElement("td")
  
let td5 = document.createElement("td")

  td1.textContent = index +1
  td2.textContent = item.description
  
  td3.textContent = item.type
  td4.textContent = item.amount
  td5.textContent = item.time
 tr.appendChild(td1)
tr.appendChild(td2)
tr.appendChild(td3)
tr.appendChild(td4)
tr.appendChild(td5)
  table.append(tr)
  
 })


 
}



tableHead();
tableValue();

//localStorage.removeItem("financialData")

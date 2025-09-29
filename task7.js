let a=Number(prompt("Enter Your monthly Income?"))
let b=Number(prompt("Enter Your Rent Expense?"))
let c=Number(prompt("Enter Your groceries Expense?"))
let d=Number(prompt("Enter Your transport Expense?"))
let total=b+c+d
if(total>a){
    alert("Overspending! Your expences exceed Your Income.")

}
else{
    alert("WithinBudget! you are managing Your finances Well.")

}
let balance=a-total
let percentage=(total/a)*100
alert("total expences:"+total+"\nRemaining balance: "+balance+"\nPercentage Spent:"+percentage+"%")

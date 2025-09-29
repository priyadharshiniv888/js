let pin=prompt("Enter Your PIN");
let balance=1000;
if (pin == 1234)
{
    let choice=prompt("Choose an option:\n 1.withdraw\n 2.deposit\n 3.check balance\n 4.change pin");
if(choice=="1.withdraw")
{
    let amount=parseInt(prompt("Enter amount to withdraw?"));
    if(amount<=balance)
    {
        balance=balance-amount;
         alert("withdrawl successfull!New balance:"+balance);

    }
    else{
        alert("Insufficient balance!");
    }

}

else if(choice=="2.deposit")
{
    let amount=parseInt(prompt("enter amount to deposit:"));
    balance=balance+amount;
    alert("deposit successful! New balance"+balance);

}
else if(choice=="3.check balance")
{
    alert("Your balance is"+balance);
}
else if(choice=="4.change pin")
{
    let newpin=prompt("enter your new pin:");
    alert("pin changed successfully:"+newpin);


}
else{
    alert("Invalid choice")
}

}
else{
    alert("Invalid PIN");
}
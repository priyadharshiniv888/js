let a=Number(prompt("Enter Your Distance?"))
let b=String(prompt("Enter your transport type?\n1.Bus\n 2.Car\n 3.Train\n 4.By Walk"))
let farperKm;
switch(b){
    
case "Bus":
    farperKm = 3
    break
case "Car":
    farperKm = 5
    break
case "Train":
    farperKm = 8
    break
case "By Walk":
    farperKm = 1
    break
}
let totalfar = a*farperKm
alert("TOTALFAR: "+ totalfar)
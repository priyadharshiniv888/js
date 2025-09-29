function quiz(){
let score = 3;
let Q1= prompt("What is Our National Bird?\na.Peacock\nb.Parrot\nc.Crow");
switch(Q1){
    case 'a':
    score++;
    break;
}

let Q2= prompt("How Many States in India?\na.27\nb.28\nc.29");
switch(Q2){
    case 'b':
    score++;
    break;
}
    
let Q3= prompt("Find the Even Number?\na.87\nb.81\nc.60");
switch(Q3){
    case 'c':
    score++;
    break;
}
alert("Final Score:"+ score+"/3");
}
quiz()
    

 validstudentage=(age)=>{
if(age<5){
    throw new Error("Age entered is less than 5");
    
    
}else{
    console.log(age);
    
}
}

console.log(validstudentage(8));

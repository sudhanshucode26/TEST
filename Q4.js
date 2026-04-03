class student{
    constructor(name,id,grade){
        this.name=name;
        this.id=id;
        this.grade=grade;
    }

 displayInfo(){
    console.log(this.name);
    console.log(this.id);
    console.log(this.grade);
    
    
    
 }
}

const ob=new student("sky",1,"A");
ob.displayInfo();
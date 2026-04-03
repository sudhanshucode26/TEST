class student{
    name;
    studentid;
    grade;
    address;
    constructor(name,studentid,grade,address){
        this.name=name;
        this.studentid=studentid;
        this.grade=grade;
        this.address=address;
    }
    displayInfo(){
console.log(this.name," ",this.studentid," ",this.grade," ",this.address);

    }
}

const ob=new student("sky",1,"A","BORIVALI");
ob.displayInfo();
class School{
     static totalstudents:number;
      studentlist: String []; 

  constructor(totalstudents:number,studentlist:String[]){
   School.totalstudents=totalstudents;
   this.studentlist=studentlist;
  }
  displayInfo(){
  console.log(School.totalstudents);
  console.log(this.studentlist);
  

  }
}
const ab= new School(5,["student1","student2","student3","student4","student5"]);
ab.displayInfo(); 
  abstract class person{
   abstract getdetails():void;
   abstract getrole():void;

  
}
class Student extends person{
  getdetails(): void {
    console.log("Student name");
    
  }
  getrole(): void {
    console.log("Studying");
    
  }
  
  
}
class Teacher extends person{
  getdetails(): void {
    console.log("Teacher Name");
    
  }
  getrole(): void {
    console.log("Teaching");
    
  }
  
}

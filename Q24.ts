abstract class Institute{
    abstract getinstitutiontype():void;
}
class Schoool extends Institute implements Management{
    addstudent(): void {
        console.log("Student Added...");
        
        
    }
    removestudent(): void {
        console.log("Student Removed...");
        
        
    }
    getinstitutiontype(): void {
        console.log("Institution Type...");
        
    }


}

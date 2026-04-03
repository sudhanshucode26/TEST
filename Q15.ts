class course{
    coursename:String;
    coursecode:number;
    courseinstructor:String;
    constructor(coursename:String,coursecode:number,courseinstructor:String){
        this.coursename=coursename;
        this.coursecode=coursecode;
        this.courseinstructor=courseinstructor;
    }
    displayinfo(){
        console.log(this.coursename);
        console.log(this.coursecode);
        console.log(this.courseinstructor);
        
        
        
    }
}
const abc=new course("Bsc IT",1234,"abc");
abc.displayinfo();

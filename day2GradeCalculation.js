function student(score) {

    switch (true) {
        case (score >= 90 && score <= 100):
            return "Grade A";
            

            case (score >= 60 && score < 90):
            return "Grade B";
            

        default :
        return "fail";
        
    }
    
}
//const mark = student(71);  //Grade B
const mark = student(95);  //Grade A
//const mark = student(50);  //Fail
console.log(mark);
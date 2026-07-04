function getGrade(marks){
    if(marks>=90)
        return "A";
    else if(75<=marks<=89)
        return "B";
    else if(50<=marks<=74)
        return "C";
    else
        return "Fail";
    }
    let marks = 82;
    let grade=getGrade(marks);
    console.log("marks: ",marks);
    console.log("Grade: ",grade);
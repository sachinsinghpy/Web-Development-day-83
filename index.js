let students = ["Shubham","Sachin","Aditya","Anapurna","Krishnanendu","Ravinadpurna","Shivesh","Pallavi","Priti","Priya","Jeenarayanpushkar"]
let houses =[]

for (const student of students){
    if (student.length <6){
        houses.push("Gryffinder")
    }
    else if (student.length <8){
        houses.push("Huffiepuf")
    }
    else if  (student.length <12){
        houses.push("Ravenclaw")
    }
    else{
        houses.push("Slytherin")
    }
}
console.log(houses)
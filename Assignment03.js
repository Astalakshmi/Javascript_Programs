// The Class Roaster Manager

//Part 1: The Raw Data (Array)
let studentSubmissions=["Alice","Bob","David","Charlie","David","Alice","Bob"];

//Part 2: The Unique Students (Set)
let uniqueStudents = new Set(studentSubmissions);  //removeDuplicates 
console.log("uniqueStudents :",uniqueStudents);

//Part 3: The Gradebook (Map
const studentGrades = new Map(); 
studentGrades.set("Alice", "A-");
studentGrades.set("Bob", "C+");
studentGrades.set("Charlie", "B");
studentGrades.set("David", "A");
console.log("Gradebook",studentGrades);

//Part 4: Grade Lookup (Functions & Error Handling)
function getGrade(studentName){
      if(studentGrades.has(studentName)){    
        return studentGrades.get(studentName);
     }          
     else{
        return `Error: Student ${studentName} not found.`;
     }
              
    }

console.log("--- Grade Lookup Results ---");
let studentsToLookup = ["Alice", "Eve", "Bob", "Frank"];

studentsToLookup.forEach(student => {
    try {
        console.log(`${student}'s grade is: ${getGrade(student)}`);
    } 
    catch (error) {
        console.error(`error.message`);
    }
    
});

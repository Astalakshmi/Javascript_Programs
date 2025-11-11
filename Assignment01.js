//"User Profile" Generator
//Part 1: Variable Declarations
let first_name="Jane";
let last_name="Doe";
let birth_year=1990;
let isLoggedIn=true;

//Part 2: The Logic (Functions & operations)
function createUserProfile(userBirthYear, userName)
{
     // calculate User's age
    const age=2025 - userBirthYear;
    return `Welcome, ${userName}! You are ${age} years old.`;

}
//Part 3: Putting It All Together
 let fullName = first_name + " " + last_name;
 let UserMessage=createUserProfile(birth_year, fullName);
 console.log(UserMessage);

 //Final Part (Using Boolean Output)
 
 console.log((isLoggedIn) ? "Status: Online":"Status: Offline");
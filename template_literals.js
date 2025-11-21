const username="kiran"
const course="Javascript"
console.log(`Hello ${username}, Welcome to the ${course} course!`)
const name = "Sam";
const age = 21;
const student = {
  name,
  age,
  greet() {
    console.log("Hello");
  }
};
student.greet()
const getfullname=(first,last)=>`${first}${last}`;
console.log(getfullname("Kiran","mai"))
//grade from 0 to 100

const scores = [50, 51, 81, 91, 100];

for (const score of scores) {
let grade;

if (score >= 91) {
  grade = "A";

}
else if (score >= 81) {
  grade = "B";
}
else if (score >= 71) {
  grade = "C";
}
else if (score >= 51) {
  grade = "D";
}
else {
  grade = "F";
}


let result = score >= 51 ? "passed" : "not passed";

switch (grade) {
  case "A" :
    console.log("Excellent");
    break;
    case "B":
      console.log("Good")
      break
      case "C":
        console.log("Avarage")
        break;
        case "D":
          console.log("Below Avarage")
          break;
          case "F":
            console.log("bad result")
            break;
}

console.log("Score:", score)
console.log("Grade:", grade)
console.log("Result:", result)
}
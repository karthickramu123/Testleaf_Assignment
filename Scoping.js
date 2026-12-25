let genderType = "female";

function printGender() {
  let color = "brown";

  if (genderType.startsWith("female")) {
    var age = 30;
    let color = "pink";

    console.log("Color inside if-block:", color);
  }

  console.log("Age outside if-block:", age);
  console.log("Color in function scope:", color);
}

printGender();
console.log("Global genderType:", genderType);

genderType = "male";
printGender();
console.log("Changed global genderType:", genderType);




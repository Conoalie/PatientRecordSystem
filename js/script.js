//Array for patients
const patients = []

//Linking form fields to patient fields
document.getElementById("patient-form").addEventListener("submit", function (event) 
{
  event.preventDefault(); //stops the default behaviour of submitting a form causing the page to reload
  const patient = 
  {
    firstName: document.getElementById("firstName").value.trim(),
    lastName: document.getElementById("lastName").value.trim(),
    dob: document.getElementById("dob").value,
    height: document.getElementById("height").value,
    weight: document.getElementById("weight").value,
    sex: document.getElementById("sex").value.trim(),
    mobile: document.getElementById("mobile").value.trim(),
    email: document.getElementById("email").value.trim(),
    healthInfo: document.getElementById("healthInfo").value.trim()
  };

  validate(patient)

  console.log(patient);
  patients.push(patient);
  console.log(patients);
});

//function to validate input patient data
function validate(p) {
  const errors = [];

  if (p.firstName.length < 2 || p.firstName.length > 20) {
    errors.push("First name must be 2-20 letters.");
  }
  if (p.lastName.length < 2 || p.lastName.length > 30) {
    errors.push("Last name must be 2-30 letters.");
  }
  if (p.dob === "" || calculateAge(p.dob) < 0 || calculateAge(p.dob) > 120) {
    errors.push("Date of birth must be a valid date giving an age of 0-120.");
  }
  if (p.height === "" || p.height < 30 || p.height > 200) {
    errors.push("Height must be between 30 and 200 cm.");
  }
  if (p.weight === "" || p.weight < 1 || p.weight > 200) {
    errors.push("Weight must be between 1 and 200 kg.");
  }
  if (p.sex === "") {
    errors.push("Select Male or Female.");
  }
  if (!/^07[0-9]{9}$/.test(p.mobile)) {
    errors.push("Mobile must be 11 digits starting with 07.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) {
    errors.push("Email must be in a valid format, e.g. name@example.com.");
  }
  return errors;
}

//Calculation Functions

//function to calculate age from date of birth
function calculateAge(dob) {
  const parts = dob.split("-");
  const birth = new Date(parts[0], parts[1] - 1, parts[2]);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  if (today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

//function to calculate BMI from weight and height.
function calculateBMI(w, h)
{
  return Math.round(w / ((h / 100) * (h / 100)) * 10) / 10;
}

//function to get the BMI category
function getCategory(bmi) 
{
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

/*
let patientID = "Patient ID";
let firstName = "First Name";
let lastName = "Last Name";
let dateOfBirth = new Date();
let height = 150; //cm
let weight = 100; //kg
let sex = "Male";
let mobileNo = "07123456789";
let eMail = "FirstNameLastName@outlook.co.uk";
let healthInfo = "Health Info";
let BMI = 50; //weight divided by height
let BMICategory = "Normal"; //Underweight: below 18.5; Normal: 18.5–24.9; Overweight: 25.0–29.9; Obese: 30 or above. 
*/
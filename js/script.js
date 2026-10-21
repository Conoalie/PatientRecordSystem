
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

  console.log(patient);
  patients.push(patient);
  console.log(patients);
});

//function to validate input patient data
//Needs work
/*
function validate(p) 
{
  if (p.firstName.length < 2 || p.firstName.length > 20) 
    {

    }
  if (p.lastName.length < 2 || p.lastName.length > 30)
    {

    }
  if (p.dob)
    {
  
    }
  if (p.height === "" || p.height < 30 || p.height > 200)
    {
  
    }
  if (p.weight === "" || p.weight < 1 || p.weight > 200)
    {
  
    }
  if (p.sex)
    {
  
    }
  if (p.mobile)
    {
    
    }
  if (p.email)
    {
    
    }
}
*/

//function to calculate BMI from weight and height.
//Need to work out how to trigger this when saving a patient then store the BMI against the patient
function calculateBMI(w, h)
{
  return Math.round(w / ((h / 100) * (h / 100)) * 10) / 10;
}

//function to get the BMI category
//For use later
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

// Validate mobile number before using
/*
if (isValidMobileNumber(mobileNo)) {
    console.log("Valid mobile number:", mobileNo);
} else {
    console.error("Invalid mobile number format.");
}
*/

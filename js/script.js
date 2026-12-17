//Array for patients
let patients = [];
let nextId = 1;
let editingId = "";

function loadData() {
  const savedPatients = localStorage.getItem("patients");
  const savedNextId = localStorage.getItem("nextId");
  if (savedPatients !== null) {
    patients = JSON.parse(savedPatients);
  }
  if (savedNextId !== null) {
    nextId = Number(savedNextId);
  }
}

function saveData() {
  localStorage.setItem("patients", JSON.stringify(patients));
  localStorage.setItem("nextId", nextId);
}

//function to read in the form and create a patient
function readForm() {
  const sexBox = document.querySelector('input[name="sex"]:checked');
  return {
    firstName: document.getElementById("firstName").value.trim(),
    lastName: document.getElementById("lastName").value.trim(),
    dob: document.getElementById("dob").value,
    height: Number(document.getElementById("height").value),
    weight: Number(document.getElementById("weight").value),
    sex: sexBox ? sexBox.value : "",
    mobile: document.getElementById("mobile").value.trim(),
    email: document.getElementById("email").value.trim(),
    health: document.getElementById("health").value.trim()
  };
}

function addPatient(p)
{
  p.id = "P" + nextId;
  nextId++;
  patients.push(p);
  saveData();
  return p.id;
}

function handleSubmit(event) {
  event.preventDefault();
  const p = readForm();

  const errors = validate(p);
  if (errors.length > 0) {
    showErrorPopup(errors);
    return;
  }

  if (editingId === "") {
    const newId = addPatient(p);
    showSuccessPopup("Patient " + newId + " added.");
    document.getElementById("patient-form").reset();
  } else {
    for (let i = 0; i < patients.length; i++) {
      if (patients[i].id === editingId) {
        p.id = editingId;
        patients[i] = p;
      }
    }
    saveData();
    showSuccessPopup("Patient " + editingId + " updated.");
    stopEditing();
  }
  refreshPage();
}

function showErrorPopup(errors) {
  alert("The patient was not saved. Please fix the following:\n\n- " + errors.join("\n- "));
}

function showSuccessPopup(text) {
  alert(text);
}

document.getElementById("patient-form").addEventListener("submit", handleSubmit);

//function to validate input patient data
function validate(p) {
  const errors = [];
  const nameCheck = /^[A-Za-z' -]+$/;

  if (p.firstName.length < 2 || p.firstName.length > 20) {
    errors.push("First name must be 2-20 characters.");
  } else if (!nameCheck.test(p.firstName)) {
    errors.push("First name can only contain letters, spaces, hyphens and apostrophes.");
  }
  if (p.lastName.length < 2 || p.lastName.length > 30) {
    errors.push("Last name must be 2-30 characters.");
  } else if (!nameCheck.test(p.lastName)) {
    errors.push("Last name can only contain letters, spaces, hyphens and apostrophes.");
  }
  if (p.dob === "" || calculateAge(p.dob) < 0 || calculateAge(p.dob) > 120) {
    errors.push("Date of birth must be a valid date giving an age of 0-120.");
  }
  if (!(p.height >= 30 && p.height <= 200)) {
    errors.push("Height must be between 30 and 200 cm.");
  }
  if (!(p.weight >= 1 && p.weight <= 200)) {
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

function showPatients() {
  const emptyBox = document.getElementById("empty-state");
  if (patients.length === 0) {
    emptyBox.textContent = "No patient records yet. Add a patient using the form.";
  } else {
    emptyBox.textContent = "";
  }

  let rows = "";
  for (let i = 0; i < patients.length; i++) {
    const p = patients[i];
    const bmi = calculateBMI(p.weight, p.height);
    rows += "<tr>" +
      "<td>" + p.id + "</td>" +
      "<td>" + p.firstName + " " + p.lastName + "</td>" +
      "<td>" + calculateAge(p.dob) + "</td>" +
      "<td>" + p.sex + "</td>" +
      "<td>" + bmi.toFixed(1) + "</td>" +
      "<td>" + getCategory(bmi) + "</td>" +
      "<td>" + p.mobile + "</td>" +
      "<td>" + p.email + "</td>" +
      "<td>" + p.health + "</td>" +
      "<td><button type='button' onclick=\"editPatient('" + p.id + "')\">Edit</button> " + "<button type='button' onclick=\"deletePatient('" + p.id + "')\">Delete</button></td>" +
      "</tr>";
  }
  document.getElementById("patient-rows").innerHTML = rows;
}

function refreshPage() {
  showPatients();
}

function deletePatient(id) {
  const sure = confirm("Delete patient " + id + "? This cannot be undone.");
  if (sure === false) {
    return;
  }
  for (let i = 0; i < patients.length; i++) {
    if (patients[i].id === id) {
      patients.splice(i, 1);
    }
  }
  if (editingId === id) {
    stopEditing();
  }
  saveData();
  refreshPage();
  showSuccessPopup("Patient " + id + " deleted.");
}

function editPatient(id) {
  for (let i = 0; i < patients.length; i++) {
    const p = patients[i];
    if (p.id === id) {
      document.getElementById("firstName").value = p.firstName;
      document.getElementById("lastName").value = p.lastName;
      document.getElementById("dob").value = p.dob;
      document.getElementById("height").value = p.height;
      document.getElementById("weight").value = p.weight;
      document.getElementById("mobile").value = p.mobile;
      document.getElementById("email").value = p.email;
      document.getElementById("health").value = p.health;
      document.querySelector('input[name="sex"][value="' + p.sex + '"]').checked = true;
    }
  }
  editingId = id;
  document.getElementById("submit-btn").textContent = "Save changes to " + id;
  document.getElementById("cancel-edit-btn").hidden = false;
  document.getElementById("firstName").focus();
}

function stopEditing() {
  editingId = "";
  document.getElementById("patient-form").reset();
  document.getElementById("submit-btn").textContent = "Add patient";
  document.getElementById("cancel-edit-btn").hidden = true;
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

document.getElementById("cancel-edit-btn").addEventListener("click", stopEditing);

loadData();
refreshPage();
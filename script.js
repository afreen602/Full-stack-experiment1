document.getElementById("admissionForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let dob = document.getElementById("dob").value;
  let course = document.getElementById("course").value;
  let terms = document.getElementById("terms").checked;
  let message = document.getElementById("message");

  // Validation
  if (!name || !email || !dob || !course) {
    message.style.color = "red";
    message.textContent = "⚠ Please fill all fields!";
    return;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    message.style.color = "red";
    message.textContent = "⚠ Invalid Email!";
    return;
  }

  let dobDate = new Date(dob);
  let today = new Date();
  if (dobDate >= today) {
    message.style.color = "red";
    message.textContent = "⚠ Date of Birth cannot be in future!";
    return;
  }

  if (!terms) {
    message.style.color = "red";
    message.textContent = "⚠ You must agree to terms!";
    return;
  }

  // Success
  message.style.color = "green";
  message.textContent = "✅ Form Submitted Successfully!";
  document.getElementById("admissionForm").reset();
});
/**
 * UC2 - On Document Load Set Event Listeners
 */
document.addEventListener('DOMContentLoaded', () => {

  // --- Element references ---
  const salaryRange   = document.getElementById('salary');
  const salaryDisplay = document.getElementById('salaryDisplay');
  const nameInput     = document.getElementById('name');
  const startDateInput = document.getElementById('startDate');
  const saveBtn       = document.getElementById('saveBtn');
  const resetBtn      = document.getElementById('resetBtn');
  const profileImgs   = document.querySelectorAll('.profile-img');

  // --- Salary range live update ---
  salaryRange.addEventListener('input', () => {
    salaryDisplay.textContent = '₹' + Number(salaryRange.value).toLocaleString('en-IN');
  });

  // --- Profile picture selection ---
  profileImgs.forEach(img => {
    img.addEventListener('click', () => {
      profileImgs.forEach(i => i.classList.remove('selected'));
      img.classList.add('selected');
      document.getElementById('profilePic').value = img.dataset.value;
    });
  });

  // --- Inline name validation on blur ---
  nameInput.addEventListener('blur', () => validateName());

  // --- Inline start date validation on change ---
  startDateInput.addEventListener('change', () => validateStartDate());

  // --- Save button ---
  saveBtn.addEventListener('click', handleSave);   // UC3 / UC4

  // --- Reset button ---
  resetBtn.addEventListener('click', handleReset); // UC5

  // --- Load existing employees on page load ---
  renderEmployeeTable();
});

/* ===================================================
   Validation helpers
=================================================== */
function validateName() {
  const name = document.getElementById('name').value.trim();
  const nameRegex = /^[A-Za-z\s]{3,}$/;
  const err = document.getElementById('nameError');
  if (!name) {
    err.textContent = 'Name is required.';
    return false;
  }
  if (!nameRegex.test(name)) {
    err.textContent = 'Name must be at least 3 letters (alphabets only).';
    return false;
  }
  err.textContent = '';
  return true;
}

function validateStartDate() {
  const val = document.getElementById('startDate').value;
  const err = document.getElementById('startDateError');
  if (!val) {
    err.textContent = 'Start date is required.';
    return false;
  }
  const selected = new Date(val);
  const today    = new Date();
  today.setHours(0, 0, 0, 0);
  if (selected > today) {
    err.textContent = 'Start date cannot be a future date.';
    return false;
  }
  err.textContent = '';
  return true;
}

function validateGender() {
  const selected = document.querySelector('input[name="gender"]:checked');
  const err = document.getElementById('genderError');
  if (!selected) { err.textContent = 'Please select a gender.'; return false; }
  err.textContent = '';
  return true;
}

function validateDepartment() {
  const checked = document.querySelectorAll('input[name="department"]:checked');
  const err = document.getElementById('departmentError');
  if (checked.length === 0) { err.textContent = 'Select at least one department.'; return false; }
  err.textContent = '';
  return true;
}

function validateForm() {
  const v1 = validateName();
  const v2 = validateGender();
  const v3 = validateDepartment();
  const v4 = validateStartDate();
  return v1 && v2 && v3 && v4;
}

/* ===================================================
   UC3 - On Save Create Employee Payroll Object
   Validates form, creates EmployeePayroll object,
   logs it to console, then delegates to UC4 for storage.
=================================================== */
function handleSave() {
  if (!validateForm()) return;

  const departments = [...document.querySelectorAll('input[name="department"]:checked')]
    .map(cb => cb.value);

  const emp = new EmployeePayroll({
    id:         Date.now(),
    name:       document.getElementById('name').value.trim(),
    profilePic: document.getElementById('profilePic').value,
    gender:     document.querySelector('input[name="gender"]:checked').value,
    department: departments,
    salary:     Number(document.getElementById('salary').value),
    startDate:  document.getElementById('startDate').value,
    notes:      document.getElementById('notes').value.trim(),
  });

  console.log('Employee Payroll Object:', emp.toString());
  console.log(emp);

  // UC4 - Save to localStorage
  saveToLocalStorage(emp);
  renderEmployeeTable();
  handleReset();
}

/* ===================================================
   UC4 - Save Employee Payroll Object to Local Storage
   Uses localStorage to persist records as a JSON array.
   Data survives browser refresh and session restarts.
=================================================== */
const STORAGE_KEY = 'employeePayrollList';

function saveToLocalStorage(empObj) {
  const list = getFromLocalStorage();
  list.push({
    id:         empObj.id,
    name:       empObj.name,
    profilePic: empObj.profilePic,
    gender:     empObj.gender,
    department: empObj.department,
    salary:     empObj.salary,
    startDate:  empObj.startDate,
    notes:      empObj.notes,
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function getFromLocalStorage() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function renderEmployeeTable() {
  const list = getFromLocalStorage();
  const tbody = document.getElementById('employeeTableBody');
  tbody.innerHTML = '';
  list.forEach((emp, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${emp.name}</td>
      <td>${emp.gender}</td>
      <td>${Array.isArray(emp.department) ? emp.department.join(', ') : emp.department}</td>
      <td>₹${Number(emp.salary).toLocaleString('en-IN')}</td>
      <td>${emp.startDate}</td>
    `;
    tbody.appendChild(tr);
  });
}

/* ===================================================
   UC5 - Reset Employee Payroll Form
   Clears all fields, errors, profile selection,
   and resets salary display to default value.
=================================================== */
function handleReset() {
  document.getElementById('payrollForm').reset();

  // Clear hidden profilePic value and deselect images
  document.getElementById('profilePic').value = '';
  document.querySelectorAll('.profile-img').forEach(img => img.classList.remove('selected'));

  // Reset salary display
  document.getElementById('salaryDisplay').textContent = '₹10,000';

  // Clear all error messages
  ['nameError', 'genderError', 'departmentError', 'startDateError', 'profilePicError']
    .forEach(id => { document.getElementById(id).textContent = ''; });
}

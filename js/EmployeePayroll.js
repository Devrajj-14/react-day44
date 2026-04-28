/**
 * UC1 - Employee Payroll Class with New Attributes
 * Defines the EmployeePayroll model with getters and setters.
 */
class EmployeePayroll {
  constructor({ id = null, name = '', profilePic = '', gender = '', department = [], salary = 0, startDate = '', notes = '' } = {}) {
    this._id = id;
    this._name = name;
    this._profilePic = profilePic;
    this._gender = gender;
    this._department = department;
    this._salary = salary;
    this._startDate = startDate;
    this._notes = notes;
  }

  // id
  get id() { return this._id; }
  set id(value) { this._id = value; }

  // name
  get name() { return this._name; }
  set name(value) {
    if (!value || value.trim() === '') throw new Error('Name cannot be empty');
    this._name = value.trim();
  }

  // profilePic
  get profilePic() { return this._profilePic; }
  set profilePic(value) { this._profilePic = value; }

  // gender
  get gender() { return this._gender; }
  set gender(value) { this._gender = value; }

  // department
  get department() { return this._department; }
  set department(value) { this._department = Array.isArray(value) ? value : [value]; }

  // salary
  get salary() { return this._salary; }
  set salary(value) {
    if (isNaN(value) || value < 0) throw new Error('Salary must be a non-negative number');
    this._salary = Number(value);
  }

  // startDate
  get startDate() { return this._startDate; }
  set startDate(value) { this._startDate = value; }

  // notes
  get notes() { return this._notes; }
  set notes(value) { this._notes = value; }

  toString() {
    return `EmployeePayroll [id=${this._id}, name=${this._name}, gender=${this._gender}, department=${this._department}, salary=${this._salary}, startDate=${this._startDate}]`;
  }
}

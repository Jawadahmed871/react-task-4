import React, { useState } from "react";
import "./StudentForm.css";
  // Assignment 5
// Student Data Collection Form Questions 1. First Name(Text box – required)Example: "John"2. Last Name(Text box – required)Example: "Smith"3. Email Address(Email input field – required)Example: "john.smith@university.edu"Note: Must include "@" and a domain (e.g., .com, .edu, .org).4. Gender(radion buttons – select one)FemaleMale

function StudentForm() {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    gender: ""
  });

  const [errors, setErrors] = useState({});
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function validate() {
    let newErrors = {};

    if (!formData.firstName) {
      newErrors.firstName = "First Name is required";
    }

    if (!formData.lastName) {
      newErrors.lastName = "Last Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter valid email (example@domain.com)";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select gender";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("Student Data:", formData);
      alert("Form Submitted Successfully!");
    }
  }

  return (
    <div className="container">
      <div className="form-card">
        <h2>Student Data Collection Form</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="firstName"
            placeholder="First Name (e.g., John)"
            value={formData.firstName}
            onChange={handleChange}
          />
          <p className="error">{errors.firstName}</p>
          <input
            type="text"
            name="lastName"
            placeholder="Last Name (e.g., Smith)"
            value={formData.lastName}
            onChange={handleChange}
          />
          <p className="error">{errors.lastName}</p>
          <input
            type="email"
            name="email"
            placeholder="Email (john@university.edu)"
            value={formData.email}
            onChange={handleChange}
          />
          <p className="error">{errors.email}</p>
          <div className="gender">
            <p>Select Gender:</p>

            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                onChange={handleChange}
              />
              Female
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                onChange={handleChange}
              />
              Male
            </label>

            <p className="error">{errors.gender}</p>
          </div>

          <button type="submit">Submit</button>

        </form>
      </div>
    </div>
  );
}
export default StudentForm;
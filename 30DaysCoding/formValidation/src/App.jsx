import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [error, setError] = useState("");

  const validateForm = () => {
    const errors = {};
    if (!name) {
      errors.name = "Name is required";
    }
    if (!email) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Email is Invalid";
    }
    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 8) {
      errors.password = "Password length should be mininum 8 characters";
    }
    if (!confirmPassword) {
      errors.confirmPassword = "Confirm Password is required";
    } else if (password !== confirmPassword) {
      errors.confirmPassword = "Password did not match";
    }
    if (!age) {
      errors.age = "Age is required";
    } else if (age < 18) {
      errors.age = "Age should be greater than 18";
    }
    if (!gender) {
      errors.gender = "Gender is required";
    }
    return errors;
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length) {
      setError(validationErrors);
    } else {
      console.log("Form Submitted");
    }
  };

  return (
    <>
      <div className="container">
        <h1>Form Validation</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Name: </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(evt) => {
                setName(evt.target.value);
              }}
            />
            {error.name}
          </div>
          <div>
            <label htmlFor="email">Email: </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(evt) => {
                setEmail(evt.target.value);
              }}
            />
            {error.email}
          </div>
          <div>
            <label htmlFor="password">Password: </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(evt) => {
                setPassword(evt.target.value);
              }}
            />
            {error.password}
          </div>
          <div>
            <label htmlFor="confirmPassword">Confirm Password : </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(evt) => {
                setConfirmPassword(evt.target.value);
              }}
            />
            {error.confirmPassword}
          </div>
          <div>
            <label htmlFor="age">Age: </label>
            <input
              type="text"
              id="age"
              value={age}
              onChange={(evt) => {
                setAge(evt.target.value);
              }}
            />
            {error.age}
          </div>
          <div>
            <label htmlFor="gender">Gender: </label>
            <select
              id="gender"
              value={gender}
              onChange={(evt) => {
                setGender(evt.target.value);
              }}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            {error.gender}
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
}

export default App;

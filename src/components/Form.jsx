import React, { useEffect, useState } from "react";

function FormSummary({ formData, imagePreview }) {
  return (
    <div>
      <h2>Form Summary</h2>
      {/* Form summary content with image preview */}
      {imagePreview && <img src={imagePreview} alt="Profile" style={{ width: "100px", borderRadius: "50%" }} />}
      <p>{formData.name} is registering for {formData.course} course</p>
      <p><strong>Agreed to Terms:</strong> {formData.agreeToTerms ? "Yes" : "No"}</p>
    </div>
  );
}

export default function Form() {

// State Management
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    profileImage: "", 
    agreeToTerms: false
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false); 

  // Side Effect: Update document title on submission
  useEffect(() => {
    document.title = isSubmitted ? `Registration: ${formData.name}` : "Formulaire d'inscription";
  }, [isSubmitted, formData.name]);

  // Handle form field changes
  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  // Form submission handler with validation and API simulation
  function handleSubmit(event) {
    event.preventDefault();
    
    if (!formData.name || !formData.email || !formData.course || !formData.agreeToTerms) {
      alert("Please fill out all fields.");
      return;
    }

    // API Simulation with Loading
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      console.log("Données envoyées à l'API :", formData);
    }, 2000);
  }

  return (
    <>
      <h1>{isSubmitted ? `Registration: ${formData.name}` : "Formulaire d'inscription"}</h1>

      {isSubmitted ? (
        <FormSummary formData={formData} imagePreview={formData.profileImage} />
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="profileImage">Profile Image URL:</label>
            <input 
              type="text" 
              id="profileImage" 
              name="profileImage" 
              value={formData.profileImage} 
              onChange={handleChange} 
              placeholder="https://i.pravatar.cc/300"
            />
            {formData.profileImage && (
              <div style={{ marginTop: "10px" }}>
                <img src={formData.profileImage} alt="Preview" style={{ width: "50px", height: "50px", objectFit: "cover" }} />
              </div>
            )}
          </div>

          <div>
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="course">Course:</label>
            <select id="course" name="course" value={formData.course} onChange={handleChange}>
              <option value="">Select a course</option>
              <option value="course1">react js</option>
              <option value="course2">Angular js</option>
              <option value="course3">Vue js</option>
            </select>
          </div>
          <div>
            <label htmlFor="agreeToTerms">
              <input type="checkbox" id="agreeToTerms" name="agreeToTerms" checked={formData.agreeToTerms} onChange={handleChange} />
              I agree to the terms
            </label>
          </div>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Loading..." : "Submit"}
          </button>
        </form>
      )}
    </>
  );
}

/* 1. we use state objecct for form data management because it allows us to easily track and update the values of multiple form fields in a single place. This approach simplifies the handling of form inputs, especially when dealing with complex forms, and ensures that the component re-renders correctly when the form data changes. 

2. The difference between a controled and an uncontrolled input is that a controlled input is managed by React state, where the value of the input is set by the state and updated through event handlers. An uncontrolled input, on the other hand, manages its own state internally and is accessed using refs. Controlled inputs provide better control over form data and are generally recommended for most use cases in React applications.

3. Real time validation makes for a better user experience because it provides immediate feedback to users as they fill out the form. This allows users to correct errors or omissions right away, reducing frustration and improving the chances of successful form submission. Real-time validation can also help guide users through the form, ensuring that they understand the requirements and can complete the form accurately and efficiently.
*/
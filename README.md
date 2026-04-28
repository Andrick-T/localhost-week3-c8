Advanced React Form Management

A dynamic React application demonstrating controlled components, form validation, asynchronous state handling, and real-time UI updates.

Features:

Controlled Form Components: Managed state for text inputs, emails, dropdowns, and checkboxes.
Dynamic Tab Title: Uses the useEffect hook to synchronize the browser tab title with the user's input.
Real-time Image Preview: Instantly displays a profile picture when a valid URL is provided.
API Simulation: Implements a mock asynchronous submission using setTimeout and a loading state.
Conditional Rendering: Switches between the registration form and a "Form Summary" view upon successful submission.
Validation: Basic client-side checks to ensure all fields are filled before processing.

Technical Stack
Framework: React.js
State Management: Functional Components with useState
Side Effects: useEffect for DOM/Document Title manipulation
Styling: CSS-in-JS (Inline styles)
Project Structure
text
src/component
├── Form.js          # Main container (Logic, State, Side Effects)
├── FormSummary.js   # Presentational component for submission results
└── index.js         # Application entry point

Key Concepts Covered
1. The preventDefault() Method
Used in the handleSubmit function to stop the browser's default behavior (page reload), allowing JavaScript to handle the data via a mock API call.
2. State Composition (The prev Pattern)
Updates to the form state use the functional update pattern setFormData(prev => ...) to ensure no data is lost when multiple fields are updated rapidly.
3. Loading & Async Simulation
javascript
setIsLoading(true);
setTimeout(() => {
  setIsLoading(false);
  setIsSubmitted(true);
}, 2000);

This mimics a real-world scenario where the UI must wait for a server response.
How to Run
Clone the repository:
bash
git clone (https://github.com/Andrick-T/localhost-week3-c8.git)
Install dependencies:
bash
npm install
Utilisez le code avec précaution.
Start the development server:
bash
npm start

📝 Usage Note
To test the Profile Image Preview, you can use dummy URLs such as:
https://pravatar.cc
https://robohash.org







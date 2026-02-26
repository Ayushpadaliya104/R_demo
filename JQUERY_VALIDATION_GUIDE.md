# jQuery Textbox Validation Guide

## Overview
A comprehensive jQuery-based validation system for form inputs with real-time validation, error messages, and styling.

## Installation

1. **jQuery is already included** in `index.html`:
```html
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
```

2. **Validation styles** are in [src/styles/validation.css](src/styles/validation.css)

3. **Validation utilities** are in [src/utils/jqueryValidation.js](src/utils/jqueryValidation.js)

## Quick Start

### Basic Form Validation
```jsx
import { initializeFormValidation } from '../../utils/jqueryValidation';

useEffect(() => {
  // Initialize validation for a form
  initializeFormValidation('.your-form-class');
}, []);
```

### HTML Form Setup
```html
<form className="your-form-class">
  <div className="form-group">
    <label>Email</label>
    <input 
      type="email" 
      name="email"
      id="emailInput"
      required
      data-validation="email"
    />
  </div>
  
  <div className="form-group">
    <label>Password</label>
    <input 
      type="password"
      name="password"
      required
      data-validation="password"
    />
  </div>
  
  <button type="submit">Submit</button>
</form>
```

## Validation Functions

### 1. `initializeFormValidation(formSelector)`
Initializes real-time validation for all input fields in a form.

**Parameters:**
- `formSelector` (string): jQuery selector for the form

**Features:**
- Real-time validation on blur
- Re-validation on input if error exists
- Form submission validation
- Automatic error message display

**Example:**
```javascript
initializeFormValidation('.login-form');
```

---

### 2. `validateField($field)`
Validates a single field based on its type and validation rules.

**Parameters:**
- `$field` (jQuery object): The input field to validate

**Returns:** `boolean` - true if valid, false otherwise

**Example:**
```javascript
const $emailInput = $('#emailInput');
if (validateField($emailInput)) {
  console.log('Email is valid');
}
```

---

### 3. `validateEmail($field, value)`
Validates email format.

**Validation Rules:**
- Must match pattern: `email@domain.com`

**Example:**
```javascript
const $email = $('#email');
validateEmail($email, 'user@example.com');
```

---

### 4. `validatePassword($field, value)`
Validates password strength.

**Validation Rules:**
- Minimum 6 characters
- Can be enhanced with patterns

**Example:**
```javascript
const $password = $('#password');
validatePassword($password, 'MyPassword123');
```

---

### 5. `validateName($field, value)`
Validates name format.

**Validation Rules:**
- Minimum 3 characters
- Only letters and spaces allowed

**Example:**
```javascript
const $name = $('#fullName');
validateName($name, 'John Doe');
```

---

### 6. `validatePhone($field, value)`
Validates phone number format.

**Validation Rules:**
- Exactly 10 digits

**Example:**
```javascript
const $phone = $('#phone');
validatePhone($phone, '1234567890');
```

---

### 7. `validateZipcode($field, value)`
Validates zipcode format.

**Validation Rules:**
- 5 to 6 digits

**Example:**
```javascript
const $zip = $('#zipcode');
validateZipcode($zip, '12345');
```

---

### 8. `validateFieldsMatch(fieldSelector1, fieldSelector2, errorMessage)`
Validates that two fields have matching values (e.g., password confirmation).

**Parameters:**
- `fieldSelector1` (string): jQuery selector for first field
- `fieldSelector2` (string): jQuery selector for second field
- `errorMessage` (string, optional): Custom error message

**Returns:** `boolean`

**Example:**
```javascript
validateFieldsMatch('#password', '#confirmPassword', 'Passwords do not match');
```

---

### 9. `validateFormComplete(formSelector)`
Validates all fields in a form and returns a summary of errors.

**Parameters:**
- `formSelector` (string): jQuery selector for the form

**Returns:** `object` - Object with field names as keys and error messages as values

**Example:**
```javascript
const errors = validateFormComplete('.register-form');
if (Object.keys(errors).length > 0) {
  console.log('Form has errors:', errors);
  // {
  //   email: 'Please enter a valid email address',
  //   password: 'Password must be at least 6 characters'
  // }
}
```

---

### 10. `clearFormValidation(formSelector)`
Removes all validation states and error messages from a form.

**Parameters:**
- `formSelector` (string): jQuery selector for the form

**Example:**
```javascript
clearFormValidation('.login-form');
```

---

## Validation Rules

### Built-in Validation Types

#### Email
```javascript
data-validation="email"
```
Pattern: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

#### Password
```javascript
data-validation="password"
```
Rules: Minimum 6 characters

#### Name
```javascript
data-validation="name"
```
Rules: 3+ characters, letters and spaces only

#### Phone
```javascript
data-validation="phone"
```
Pattern: `/^[0-9]{10}$/` (10 digits)

#### Zipcode
```javascript
data-validation="zipcode"
```
Pattern: `/^[0-9]{5,6}$/` (5-6 digits)

---

## CSS Classes

### Error State
```css
.input-error {
  border-color: #e74c3c;
  background-color: #fadbd8;
}
```

### Success State
```css
.input-success {
  border-color: #27ae60;
  background-color: #d5f4e6;
}
```

### Error Message
```css
.error-message {
  color: #e74c3c;
  font-size: 0.85rem;
  padding: 5px;
  border-left: 3px solid #e74c3c;
}
```

---

## Complete Example

### React Component with Validation

```jsx
import { useState, useEffect } from 'react';
import { 
  initializeFormValidation, 
  validateFormComplete,
  validateFieldsMatch 
} from '../../utils/jqueryValidation';
import '../../styles/validation.css';

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    initializeFormValidation('.register-form');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    const errors = validateFormComplete('.register-form');
    
    if (Object.keys(errors).length > 0) {
      console.log('Validation errors:', errors);
      return;
    }

    // Validate password match
    if (!validateFieldsMatch('#password', '#confirmPassword')) {
      return;
    }

    // All validations passed
    console.log('Form is valid, submit data:', formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="register-form">
      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          id="name"
          value={formData.name}
          onChange={handleChange}
          required
          data-validation="name"
        />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          name="email"
          id="email"
          value={formData.email}
          onChange={handleChange}
          required
          data-validation="email"
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          name="password"
          id="password"
          value={formData.password}
          onChange={handleChange}
          required
          data-validation="password"
        />
      </div>

      <div className="form-group">
        <label>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          id="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          data-validation="password"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Register
      </button>
    </form>
  );
}
```

---

## Validation Flow

1. **User enters data** → Field gets focus
2. **User leaves field** → `blur` event triggers validation
3. **If error:** Error message appears, input gets `input-error` class
4. **User corrects field** → `input` event re-validates
5. **If fixed:** Error removed, input gets `input-success` class
6. **Form submission:** All fields validated before submit

---

## Custom Validation Rules

To add custom validation rules, modify the `validationRules` object in `jqueryValidation.js`:

```javascript
const validationRules = {
  // ... existing rules ...
  username: {
    minLength: 3,
    pattern: /^[a-zA-Z0-9_]+$/,
    message: 'Username must be 3+ characters with letters, numbers, and underscores only'
  }
};
```

Then use it:
```html
<input type="text" data-validation="username" />
```

---

## Troubleshooting

### jQuery not found error
**Solution:** Ensure jQuery is loaded before the validation script:
```html
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
```

### Validation not triggering
**Solution:** Ensure form has the correct selector class name and jQuery validation is initialized

### Error messages not showing
**Solution:** Import the validation CSS file in your component:
```javascript
import '../../styles/validation.css';
```

---

## Files Structure

```
src/
├── utils/
│   └── jqueryValidation.js      # Main validation utility
├── styles/
│   ├── validation.css           # Validation styling
│   └── auth.css                 # Form styling
└── pages/
    └── auth/
        ├── Login.jsx            # Login with validation
        └── Register.jsx         # Register with validation
```

---

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Requires jQuery 3.6.0+

---

## Performance Tips

1. Use `validateFormComplete()` only on form submit
2. Let blur/input events handle real-time validation
3. Clear validation states when resetting forms
4. Use `data-validation` attribute for auto-detection

---

## Security Notes

- Validation is client-side only
- Always validate on the server as well
- Never trust client-side validation alone
- Sanitize all inputs on the backend

---

## API Reference Summary

| Function | Purpose | Returns |
|----------|---------|---------|
| `initializeFormValidation()` | Setup form validation | void |
| `validateField()` | Validate single field | boolean |
| `validateEmail()` | Validate email | boolean |
| `validatePassword()` | Validate password | boolean |
| `validateName()` | Validate name | boolean |
| `validatePhone()` | Validate phone | boolean |
| `validateZipcode()` | Validate zipcode | boolean |
| `validateFieldsMatch()` | Compare two fields | boolean |
| `validateFormComplete()` | Validate entire form | object |
| `clearFormValidation()` | Clear all states | void |


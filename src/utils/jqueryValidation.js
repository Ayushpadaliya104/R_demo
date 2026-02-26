/**
 * jQuery Textbox Validation Utility
 * Provides comprehensive form validation using jQuery
 */

// Validation Rules Object
const validationRules = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address'
  },
  password: {
    minLength: 6,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,}$/,
    message: 'Password must be at least 6 characters with uppercase, lowercase, and number'
  },
  name: {
    minLength: 3,
    pattern: /^[a-zA-Z\s]+$/,
    message: 'Name must be at least 3 characters and contain only letters'
  },
  phone: {
    pattern: /^[0-9]{10}$/,
    message: 'Please enter a valid 10-digit phone number'
  },
  zipcode: {
    pattern: /^[0-9]{5,6}$/,
    message: 'Please enter a valid zip code'
  }
};

/**
 * Initialize jQuery validation for all form textboxes
 * @param {string} formSelector - jQuery selector for the form
 */
export function initializeFormValidation(formSelector) {
  if (typeof jQuery === 'undefined' || typeof $ === 'undefined') {
    console.error('jQuery is not loaded. Please include jQuery before using validation.');
    return;
  }

  const $form = $(formSelector);

  if ($form.length === 0) {
    console.warn(`Form with selector "${formSelector}" not found.`);
    return;
  }

  // Get all input textboxes in the form
  const $inputs = $form.find('input[type="text"], input[type="email"], input[type="password"], textarea');

  // Add input event listeners for real-time validation
  $inputs.on('blur', function () {
    validateField($(this));
  });

  $inputs.on('input', function () {
    const $field = $(this);
    // Re-validate if field has error class
    if ($field.hasClass('input-error')) {
      validateField($field);
    }
  });

  // Form submit validation
  $form.on('submit', function (e) {
    let isValid = true;

    $inputs.each(function () {
      if (!validateField($(this))) {
        isValid = false;
      }
    });

    if (!isValid) {
      e.preventDefault();
      console.log('Form validation failed');
    }

    return isValid;
  });
}

/**
 * Validate a single field
 * @param {jQuery} $field - jQuery object of the input field
 * @returns {boolean} - True if valid, false otherwise
 */
export function validateField($field) {
  if (typeof $ === 'undefined') {
    console.error('jQuery is not loaded.');
    return false;
  }

  const value = $field.val().trim();
  const fieldType = $field.attr('type') || 'text';
  const fieldName = $field.attr('name') || $field.attr('id');
  const dataValidation = $field.data('validation');

  // Clear previous error state
  removeErrorState($field);

  // Required validation
  if ($field.prop('required') && !value) {
    setErrorState($field, `${fieldName} is required`);
    return false;
  }

  // If field is empty and not required, it's valid
  if (!value && !$field.prop('required')) {
    return true;
  }

  // Type-specific validation
  if (dataValidation) {
    return validateByType($field, value, dataValidation);
  }

  // Auto-detect based on input type
  switch (fieldType) {
    case 'email':
      return validateEmail($field, value);
    case 'password':
      return validatePassword($field, value);
    default:
      // Check for name patterns
      if (fieldName && fieldName.toLowerCase().includes('name')) {
        return validateName($field, value);
      }
      if (fieldName && fieldName.toLowerCase().includes('phone')) {
        return validatePhone($field, value);
      }
      if (fieldName && fieldName.toLowerCase().includes('zip')) {
        return validateZipcode($field, value);
      }
  }

  return true;
}

/**
 * Validate by custom type
 * @param {jQuery} $field - jQuery field object
 * @param {string} value - Field value
 * @param {string} type - Validation type
 * @returns {boolean}
 */
function validateByType($field, value, type) {
  const rule = validationRules[type];

  if (!rule) {
    console.warn(`Validation rule for type "${type}" not found`);
    return true;
  }

  if (rule.minLength && value.length < rule.minLength) {
    setErrorState($field, rule.message);
    return false;
  }

  if (rule.pattern && !rule.pattern.test(value)) {
    setErrorState($field, rule.message);
    return false;
  }

  setSuccessState($field);
  return true;
}

/**
 * Validate email format
 * @param {jQuery} $field - jQuery field object
 * @param {string} value - Email value
 * @returns {boolean}
 */
export function validateEmail($field, value) {
  const rule = validationRules.email;
  if (!rule.pattern.test(value)) {
    setErrorState($field, rule.message);
    return false;
  }
  setSuccessState($field);
  return true;
}

/**
 * Validate password
 * @param {jQuery} $field - jQuery field object
 * @param {string} value - Password value
 * @returns {boolean}
 */
export function validatePassword($field, value) {
  if (value.length < 6) {
    setErrorState($field, 'Password must be at least 6 characters');
    return false;
  }
  setSuccessState($field);
  return true;
}

/**
 * Validate name format
 * @param {jQuery} $field - jQuery field object
 * @param {string} value - Name value
 * @returns {boolean}
 */
export function validateName($field, value) {
  if (value.length < 3) {
    setErrorState($field, 'Name must be at least 3 characters');
    return false;
  }
  if (!/^[a-zA-Z\s]+$/.test(value)) {
    setErrorState($field, 'Name can only contain letters and spaces');
    return false;
  }
  setSuccessState($field);
  return true;
}

/**
 * Validate phone number
 * @param {jQuery} $field - jQuery field object
 * @param {string} value - Phone value
 * @returns {boolean}
 */
export function validatePhone($field, value) {
  const rule = validationRules.phone;
  if (!rule.pattern.test(value)) {
    setErrorState($field, rule.message);
    return false;
  }
  setSuccessState($field);
  return true;
}

/**
 * Validate zipcode
 * @param {jQuery} $field - jQuery field object
 * @param {string} value - Zipcode value
 * @returns {boolean}
 */
export function validateZipcode($field, value) {
  const rule = validationRules.zipcode;
  if (!rule.pattern.test(value)) {
    setErrorState($field, rule.message);
    return false;
  }
  setSuccessState($field);
  return true;
}

/**
 * Validate matching fields (e.g., password confirmation)
 * @param {string} fieldSelector1 - Selector for first field
 * @param {string} fieldSelector2 - Selector for second field
 * @param {string} errorMessage - Custom error message
 * @returns {boolean}
 */
export function validateFieldsMatch(fieldSelector1, fieldSelector2, errorMessage = 'Fields do not match') {
  const $field1 = $(fieldSelector1);
  const $field2 = $(fieldSelector2);

  if ($field1.val() !== $field2.val()) {
    setErrorState($field2, errorMessage);
    return false;
  }

  removeErrorState($field2);
  return true;
}

/**
 * Set error state for a field
 * @param {jQuery} $field - jQuery field object
 * @param {string} message - Error message
 */
function setErrorState($field, message) {
  $field.addClass('input-error').removeClass('input-success');

  // Remove existing error message
  $field.siblings('.error-message').remove();

  // Add error message element
  const $errorMsg = $(`<span class="error-message" style="color: #e74c3c; font-size: 0.85rem; display: block; margin-top: 5px;">${message}</span>`);
  $field.after($errorMsg);
}

/**
 * Set success state for a field
 * @param {jQuery} $field - jQuery field object
 */
function setSuccessState($field) {
  $field.addClass('input-success').removeClass('input-error');
  $field.siblings('.error-message').remove();
}

/**
 * Remove error state from field
 * @param {jQuery} $field - jQuery field object
 */
function removeErrorState($field) {
  $field.removeClass('input-error input-success');
  $field.siblings('.error-message').remove();
}

/**
 * Validate entire form and return all errors
 * @param {string} formSelector - jQuery selector for the form
 * @returns {object} - Object with field names and their error messages
 */
export function validateFormComplete(formSelector) {
  if (typeof $ === 'undefined') {
    console.error('jQuery is not loaded.');
    return {};
  }

  const $form = $(formSelector);
  const errors = {};

  if ($form.length === 0) {
    console.warn(`Form with selector "${formSelector}" not found.`);
    return errors;
  }

  const $inputs = $form.find('input[type="text"], input[type="email"], input[type="password"], textarea');

  $inputs.each(function () {
    const $field = $(this);
    const fieldName = $field.attr('name') || $field.attr('id') || 'unknown';

    if (!validateField($field)) {
      const $errorMsg = $field.siblings('.error-message');
      errors[fieldName] = $errorMsg.text() || 'Validation failed';
    }
  });

  return errors;
}

/**
 * Clear all validation states from form
 * @param {string} formSelector - jQuery selector for the form
 */
export function clearFormValidation(formSelector) {
  if (typeof $ === 'undefined') {
    console.error('jQuery is not loaded.');
    return;
  }

  const $form = $(formSelector);
  const $inputs = $form.find('input[type="text"], input[type="email"], input[type="password"], textarea');

  $inputs.each(function () {
    removeErrorState($(this));
  });
}

// Export validation rules for custom usage
export { validationRules };

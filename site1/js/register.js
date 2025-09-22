// Script - register.js
// This script validates a form.

// Function called when the form is submitted.
// Function validates the form data.
function validateForm(e) {
    'use strict';

    // Get the event object:
	if (typeof e == 'undefined') e = window.event;

    // Get form references:
	var firstName = U.$('firstName');
	var lastName = U.$('lastName');
	var email = U.$('email');
	var phone = U.$('phone');
	var city = U.$('city');
	var state = U.$('state');
	var postcode = U.$('postcode');
	var posttip = document.getElementById('posttip');

	// Flag variable:
	var error = false;
	var correct = false;

	// Validate the first name:
	if (/^[A-Z \.\-']{2,20}$/i.test(firstName.value)) {
		removeErrorMessage('firstName');
		addCorrectMessage('firstName', "\u2713");
		correct = true;
	} else {
		addErrorMessage("firstName", 'Please enter your first name.');
		removeCorrectMessage("firstName");
		error = true;
	}

	// Validate the last name:
	if (/^[A-Z \.\-']{2,20}$/i.test(lastName.value)) {
		removeErrorMessage('lastName');
		addCorrectMessage('lastName', "\u2713");
		correct = true;
	} else {
		addErrorMessage('lastName', 'Please enter your last name.');
		removeCorrectMessage('lastName');
		error = true;
	}
	
	// Validate the email address:
	if (/^[\w.-]+@[\w.-]+\.[A-Za-z]{2,6}$/.test(email.value)) {
		removeErrorMessage('email');
		addCorrectMessage('email', "\u2713");
		correct = true;
	} else {
		addErrorMessage('email', 'Please enter your email address.');
		removeCorrectMessage('email');
		error = true;
	}
	
	// Validate the phone number:
	if (/\d{3}[ \-\.]?\d{3}[ \-\.]?\d{4}/.test(phone.value)) {
		removeErrorMessage('phone');
		addCorrectMessage('phone', "\u2713");
		correct = true;
	} else {
		addErrorMessage('phone', 'Please enter your phone number.');
		removeCorrectMessage('phone');
		error = true;
	}

	//Validate the city:
	if (/^\s*[a-zA-Z]{1}[0-9a-zA-Z][0-9a-zA-Z '-.=#/]*$/.test(city.value)) {
		removeErrorMessage('city');
		addCorrectMessage('city', "\u2713");
		correct = true;
	} else {
		addErrorMessage ('city', 'Please enter your city.');
		removeCorrectMessage('city');
		error = true;
	}

	// Validate the state:
	if (state.selectedIndex != 0) {
		removeErrorMessage('state');
		addCorrectMessage('state', "\u2713");
		correct = true;
	} else {
		addErrorMessage('state', 'Please select your state.');
		removeCorrectMessage('state');
		error = true;
	}
	
	// Validate the postcode:
	if (/^\d{4}$/.test(postcode.value)) {
		removeErrorMessage('postcode');
		addCorrectMessage('postcode', "\u2713");
		posttip.style.display= 'none';
		correct = true;
		
	} else {
		addErrorMessage('postcode', 'Please enter your postcode.');
		U.enableTooltips('postcode');
		removeCorrectMessage('postcode');
		error = true;
		posttip.style.display= 'block';
	}

    // If an error occurred, prevent the default behavior:
	if (error) {

		// Prevent the form's submission:
	    if (e.preventDefault) {
	        e.preventDefault();
	    } else {
	        e.returnValue = false;
	    }
	    return false;
	}

	if (correct) {
		if (e.preventDefault) {
	        e.preventDefault();
	    } else {
	        e.returnValue = false;
	    }
	    return false;
	}
    
} // End of validateForm() function.

// Function called when the terms checkbox changes.
// Function enables and disables the submit button.
function toggleSubmit() {
	'use strict';
    
	// Get a reference to the submit button:
	var submit = U.$('submit');
	
	// Toggle its disabled property:
	if (U.$('terms').checked) {
		submit.disabled = false;
	} else {
		submit.disabled = true;
	}
	
} // End of toggleSubmit() function.

// Establish functionality on window load:
window.onload = function() {
    'use strict';

	// The validateForm() function handles the form:
    U.addEvent(U.$('theForm'), 'submit', validateForm);

	// Disable the submit button to start:
	U.$('submit').disabled = true;

	// Watch for changes on the terms checkbox:
    U.addEvent(U.$('terms'), 'change', toggleSubmit);

	// Enbable tooltips on the phone number:
	U.enableTooltips('phone');
	
	var posttip = document.getElementById('posttip');
	posttip.style.display= 'none';
};

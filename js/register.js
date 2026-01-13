function validateForm(e) {
    'use strict';

    // Get the event object:
	if (typeof e == 'undefined') e = window.event;

    // Get form references:
	var firstName = U.$('firstName');
	var lastName = U.$('lastName');
	var email = U.$('email');
	var phone = U.$('phone');
	var enquiry = U.$('enquiry-option');
	var message = U.$('message');
	var terms = U.$('terms');

	// Flag variable:
	var error = false;

	// Validate the first name:
	if (/^[A-Z \.\-']{2,20}$/i.test(firstName.value)) {
		removeErrorMessage('firstName');
		addConfirmationMessage('firstName', '✓ Valid');
	} else {
		removeConfirmationMessage('firstName');
		addErrorMessage('firstName', 'Please enter your first name.');
		error = true;
	}

	// Validate the last name:
	if (/^[A-Z \.\-']{2,20}$/i.test(lastName.value)) {
		removeErrorMessage('lastName');
		addConfirmationMessage('lastName', '✓ Valid');
	} else {
		removeConfirmationMessage('lastName');
		addErrorMessage('lastName', 'Please enter your last name.');
		error = true;
	}
	
	// Validate the email address:
	if (/^[\w.-]+@[\w.-]+\.[A-Za-z]{2,6}$/.test(email.value)) {
		removeErrorMessage('email');
		addConfirmationMessage('email', '✓ Valid email');
	} else {
		removeConfirmationMessage('email');
		addErrorMessage('email', 'Please enter your email address.');
		error = true;
	}
	
	// Validate the phone number:
	if (/^(?:\d{8}|\d{10}|\d{4}\s\d{4}|\d{4}\s\d{3}\s\d{3})$/.test(phone.value)) {
		removeErrorMessage('phone');
		addConfirmationMessage('phone', '✓ Valid phone number');
	} else {
		removeConfirmationMessage('phone');
		addErrorMessage('phone', 'Please enter your phone number.');
		error = true;
	}

	
	// Validate the enquiry:
	if (enquiry.selectedIndex != 0) {
		removeErrorMessage('enquiry-option');
		addConfirmationMessage('enquiry-option', '✓ Selected');
	} else {
		removeConfirmationMessage('enquiry-option');
		addErrorMessage('enquiry-option', 'Please select an option.');
		error = true;
	}
	
	// Validate the message:
	if (message.value.trim().length >= 10) { 
		removeErrorMessage('message');
		addConfirmationMessage('message', '✓ Valid message');
	} else {
		removeConfirmationMessage('message');
		addErrorMessage('message', 'Please enter your message (at least 10 characters).');
		error = true;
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
	

	if (!error) {
		if (e.preventDefault) {
			e.preventDefault();
		} else {
			e.returnValue = false;
		}

		setTimeout(function() {
		alert('Success! Thanks for getting in touch, ' + firstName.value + '. We will be in touch shortly.');
		location.reload();
		}, 100);

		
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

document.addEventListener('DOMContentLoaded', function() {
	var form = document.getElementById('contactForm');
	if (form) {
		form.onsubmit = validateForm;
	}
});

// Establish functionality on window load:
window.onload = function() {
    'use strict';

	// The validateForm() function handles the form:
    U.addEvent(U.$('contactForm'), 'submit', validateForm);

	// Disable the submit button to start:
	U.$('submit').disabled = true;

	// Watch for changes on the terms checkbox:
    U.addEvent(U.$('terms'), 'change', toggleSubmit);

	// Enbable tooltips on the phone number:
	U.enableTooltips('phone');
	



};
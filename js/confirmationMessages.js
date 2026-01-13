// Script - confirmationMessages.js
// This script defines functions for adding and removing confirmation messages.

// This function adds the error message.
// It takes two arguments: the form element ID and the message.
function addConfirmationMessage(id, msg) {
   	'use strict';
    
    // Get the form element reference:
    var elem = document.getElementById(id);
    
    // Define the new span's ID value:
    var newId = id + 'Confirmation';
    
    // Check for the existence of the span:
    var span = document.getElementById(newId);
    if (span) {
        span.firstChild.nodeValue = msg; // Update
    } else { // Create new.
    
        // Create the span:
        span = document.createElement('span');
        span.id = newId;
		span.className = 'confirmation';
        span.appendChild(document.createTextNode(msg));
        if (id === 'phone') {
            // Insert after the label, not inside it
            var label = elem.parentNode;
            label.parentNode.insertBefore(span, label.nextSibling);
        } else {
            elem.parentNode.insertBefore(span, elem.nextSibling);
            elem.previousSibling.className = 'confirmation';
        }

    } // End of main IF-ELSE.

} // End of addErrorMessage() function.

// This function removes the error message.
// It takes one argument: the form element ID.
function removeConfirmationMessage(id) {
   	'use strict';

    // Get a reference to the span:
    var span = document.getElementById(id + 'Confirmation');
	if (span) {
    
	    // Remove the class from the label:
	    span.previousSibling.previousSibling.className = null;
    
	    // Remove the span:
	    span.parentNode.removeChild(span);

	} // End of IF.
    
} // End of removeConfirmationMessage() function.
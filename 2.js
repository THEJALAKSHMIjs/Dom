//JavaScript updates the DOM
//Example:

//document.getElementById("demo").textContent = "Hello World";
// // Browser checks what changed

// Not all changes need full re-rendering.

//  Recalculate styles (Repaint preparation)

// The browser recalculates CSS:

// Colors

// Fonts

// Visibility

// Example:

// element.style.color = "red";

//  Layout (Reflow) – if needed

// If the change affects size or position, the browser recalculates layout:

// Width

// Height

// Position of elements

// Example:

// element.style.width = "200px";


// Layout is expensive, so browsers try to avoid it when possible.

//  Paint (Repaint)

// The browser draws pixels on the screen:

// Text

// Colors

// Borders

// Images

// Example:

// element.style.backgroundColor = "blue";

//  Composite & display

// Finally, the browser combines layers and shows the updated page to the user.
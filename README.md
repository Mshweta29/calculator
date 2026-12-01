# Calculator
 
A simple calculator built with HTML, CSS, and JavaScript.
 
## Features
 
- Add, subtract, multiply, divide, and modulo (`%`)
- Decimal and `00` buttons
- `AC` to clear and `DEL` to delete the last digit
- Shows an error on division by zero
## Run Locally
 
```bash
git clone https://github.com/Mshweta29/calculator.git
cd calculator
```
 
Then open `index.html` in your browser.
 
## Files
 
- `index.html` - layout
- `style.css` - styling
- `script.js` - calculator logic

 ## What I Learned

- Using the DOM (`querySelector`, `textContent`) to update the display
- Handling button clicks with `onclick` and JavaScript functions
- Managing calculator state with variables like `currentValue`, `previousValue`, and `operator`
- Using a `switch` statement to perform different operations
- Converting strings to numbers with `parseFloat()`
- Handling edge cases like division by zero and floating-point errors (`0.1 + 0.2`)
- Building a button layout with CSS Grid
- Adding hover and click effects with CSS transitions

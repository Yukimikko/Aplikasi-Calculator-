// Get DOM elements
const number1Input = document.getElementById('number1');
const number2Input = document.getElementById('number2');
const operationSelect = document.getElementById('operation');
const resultDisplay = document.getElementById('result');
const resetBtn = document.getElementById('resetBtn');

// Function to calculate result
function calculate() {
    const num1 = parseFloat(number1Input.value) || 0;
    const num2 = parseFloat(number2Input.value) || 0;
    const operation = operationSelect.value;
    
    let result;
    
    switch(operation) {
        case 'add':
            result = num1 + num2;
            break;
        case 'subtract':
            result = num1 - num2;
            break;
        case 'multiply':
            result = num1 * num2;
            break;
        case 'divide':
            if (num2 === 0) {
                result = 'Error! ÷ by 0';
            } else {
                result = num1 / num2;
            }
            break;
        default:
            result = 0;
    }
    
    // Format result display
    if (typeof result === 'number') {
        // Check if result is an integer
        if (Number.isInteger(result)) {
            resultDisplay.textContent = result.toLocaleString('id-ID');
        } else {
            // For decimal numbers, show up to 4 decimal places
            resultDisplay.textContent = parseFloat(result.toFixed(4)).toLocaleString('id-ID');
        }
    } else {
        resultDisplay.textContent = result;
    }
    
    // Add animation effect
    resultDisplay.style.transform = 'scale(1.1)';
    setTimeout(() => {
        resultDisplay.style.transform = 'scale(1)';
    }, 200);
}

// Add event listeners for real-time calculation
number1Input.addEventListener('input', calculate);
number2Input.addEventListener('input', calculate);
operationSelect.addEventListener('change', calculate);

// Reset button functionality
resetBtn.addEventListener('click', () => {
    // Add explosion effect
    resetBtn.style.transform = 'scale(0.9)';
    setTimeout(() => {
        resetBtn.style.transform = 'scale(1.1)';
    }, 100);
    setTimeout(() => {
        resetBtn.style.transform = 'scale(1)';
    }, 200);
    
    // Reset all values
    number1Input.value = '';
    number2Input.value = '';
    operationSelect.value = 'add';
    resultDisplay.textContent = '0';
    
    // Add celebration effect
    resultDisplay.style.transform = 'scale(1.3) rotate(360deg)';
    setTimeout(() => {
        resultDisplay.style.transform = 'scale(1) rotate(0deg)';
    }, 500);
    
    // Focus back to first input
    number1Input.focus();
});

// Initialize with default calculation
calculate();

// Add keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        // Focus cycles through inputs
        if (document.activeElement === number1Input) {
            number2Input.focus();
        } else if (document.activeElement === number2Input) {
            operationSelect.focus();
        } else if (document.activeElement === operationSelect) {
            number1Input.focus();
        }
    }
});

// Add some fun effects
number1Input.addEventListener('focus', () => {
    number1Input.style.borderColor = '#a855f7';
});

number1Input.addEventListener('blur', () => {
    number1Input.style.borderColor = '#e9d5ff';
});

number2Input.addEventListener('focus', () => {
    number2Input.style.borderColor = '#a855f7';
});

number2Input.addEventListener('blur', () => {
    number2Input.style.borderColor = '#e9d5ff';
});

operationSelect.addEventListener('focus', () => {
    operationSelect.style.borderColor = '#a855f7';
});

operationSelect.addEventListener('blur', () => {
    operationSelect.style.borderColor = '#e9d5ff';
});

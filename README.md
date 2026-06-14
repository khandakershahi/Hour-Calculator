# Hour Calculator

A simple and efficient web-based tool to convert time (HH:MM) into decimal hours and calculate billing based on an hourly rate.

## Features

- **Time Conversion:** Automatically converts hours and minutes (e.g., 01:30) into decimal format (e.g., 1.50).
- **Billing Calculation:** Calculates the total bill based on a user-provided hourly rate.
- **Smart Time Input:** 
  - Automatically inserts a colon after the first two digits.
  - Prevents non-numeric input.
  - Handles backspacing gracefully.
- **Responsive Design:** A clean, modern interface that works on both desktop and mobile devices.
- **Visual Feedback:** Color-coded results for easy reading.

## How to Use

1. **Enter Time:** Type the hours and minutes in the `HH:MM` field. The colon will be added automatically after you type two digits (e.g., typing "0130" results in "01:30").
2. **Enter Rate:** Input your hourly rate in the "Hourly Rate ($)" field.
3. **Calculate:** Click the **Calculate** button to see the decimal hours and the total bill.
4. **Clear:** Use the **Clear** button to reset the inputs and result.

## Technical Details

- **HTML5:** Semantic structure for the calculator interface.
- **Vanilla CSS3:** Custom styling with a focus on usability and aesthetics, including a dark/modern theme.
- **Vanilla JavaScript:**
  - Real-time input masking for the time field.
  - Dynamic calculation logic.
  - DOM manipulation for displaying results.

## Files

- `index.html`: The main structure.
- `style.css`: The visual styling.
- `main.js`: The application logic and input handling.

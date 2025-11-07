# COCOMO and Function Points Calculator

![ui](images/ui.png)

A web-based calculator that implements three major software estimation models:

- COCOMO I (Basic and Intermediate)
- COCOMO II (Early Design and Post-Architecture)
- Function Points Analysis

## Features

### COCOMO I Estimation

- Basic mode calculations using organic, semi-detached, and embedded project types
- Intermediate mode with 15 cost drivers for more accurate estimation
- Calculates effort (person-months), development time (months), and staff size

### COCOMO II Estimation

- Early Design mode with 7 early estimation parameters
- Post-Architecture mode with 17 detailed effort multipliers
- Scale factors for project scaling
- Modern software development effort estimation

### Function Points Analysis

- Calculation of Unadjusted Function Points (UFP)
- Technical Complexity Factor adjustment
- Support for multiple programming languages with LOC conversion
- External Inputs (EI), External Outputs (EO), External Queries (EQ)
- Internal Logical Files (ILF) and External Interface Files (EIF)

## Usage

1. Select the desired estimation model using the top navigation buttons:
   - Function Points
   - COCOMO I
   - COCOMO II

2. For COCOMO models:
   - Enter the size in KLOC (thousand lines of code)
   - Select the project type
   - Adjust cost drivers or effort multipliers as needed

3. For Function Points:
   - Enter counts for each function type (EI, EO, EQ, ILF, EIF)
   - Select the target programming language
   - Adjust technical complexity factors
   - View the calculated UFP, adjusted FP, and equivalent KLOC

## Technical Stack

The calculator is implemented as a pure frontend application using:

- HTML5
- CSS3 with Material Design 3 principles
- Vanilla JavaScript
- No external dependencies required

## Implementation Features

- Responsive design that works on both desktop and mobile devices
- Dark/Light theme support
- Real-time calculations
- Modern Material Design 3 UI components
- Localized in Ukrainian language

## Installation

No installation required. Simply open `index.html` in a web browser to use the calculator.

## Development

To modify or enhance the calculator:

1. Clone the repository:

```bash
git clone https://github.com/finkord/cocomo_and_functional_points_calculator.git
```

1. Make changes to the relevant files:
   - `index.html` - Structure and UI components
   - `script.js` - Calculator logic and event handlers
   - CSS styles are embedded in `index.html`

1. Test changes by opening `index.html` in a web browser

## License

This project is provided as-is with no explicit license. All rights reserved.

## Author

[finkord](https://github.com/finkord)

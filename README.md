# Bus Boarding Sequence Generator

An Angular application that reads bus booking data and generates an optimized boarding sequence based on seat proximity to the front entry.

## Features

- 📁 **File Upload**: Upload CSV files containing booking data with drag & drop support
- 🚌 **Smart Sorting**: Automatically sorts bookings by seat proximity to front entry
- 📊 **Visual Display**: Beautiful table showing the boarding sequence with priority indicators
- 📥 **Export**: Download the generated sequence as CSV
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices
- ✅ **Validation**: Comprehensive file validation and error handling

## How It Works

1. **Upload Data**: Upload a CSV file with booking data (Booking_ID and Seats columns)
2. **Processing**: The app calculates seat distances from the front based on row numbers
3. **Sorting**: Bookings are sorted by:
   - Primary: Closest seat to front (lower row numbers first)
   - Secondary: Booking_ID in ascending order (for ties)
4. **Display**: View the optimized boarding sequence in a user-friendly table

## File Format

The CSV file should contain the following columns:
- `Booking_ID`: Unique identifier for each booking
- `Seats`: Comma-separated list of seat labels (e.g., "A1,B1,A2")

### Sample CSV Format:
```csv
Booking_ID,Seats
BK001,"A1,B1,A2"
BK002,"C15,D15"
BK003,"A5"
BK004,"B20,C20,D20"
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Angular CLI

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:4200`

### Testing

Run the unit tests:
```bash
npm test
```

### Building

Build the project for production:
```bash
npm run build
```

## Usage

1. **Upload File**: Click the upload area or drag a CSV file onto it
2. **Preview**: Review the file content in the preview section
3. **Generate**: Click "Generate Boarding Sequence" to process the data
4. **View Results**: The boarding sequence will be displayed in a table
5. **Export**: Download the sequence as CSV using the download button
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

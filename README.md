# Build vs Buy Decision Framework

A strategic tool for product managers to map technical domains onto a decision framework that helps determine whether to build in-house, buy from vendors, or outsource.

## Features

- **9x9 Strategic Grid**: Visual representation with Business Differentiation (X-axis) and Complexity (Y-axis)
- **Four Quadrants**:
  - **Commodity** (X:0-3, Y:0-9): Buy or outsource - not differentiating
  - **Overhead** (X:3-6, Y:3-9): Tolerate or optimize - necessary but burdensome
  - **Supporting** (X:3-9, Y:0-3): Build selectively - differentiating but replicable
  - **Core** (X:6-9, Y:3-9): Invest heavily - strategic competitive advantage
- **Interactive Domain Mapping**: Add, edit, and drag domains freely on the grid
- **Strategic Recommendations**: Automatic categorization and actionable guidance
- **Example Domains**: Pre-loaded examples to get started quickly
- **Data Persistence**: Automatically saves your work to browser localStorage
- **Domain Management**: Full CRUD operations with name and description

## Usage

1. **Load Examples** or click **Add Domain** to start mapping
2. **Click on a domain** to edit its name and description
3. **Drag domains** on the grid to position them based on:
   - How much they differentiate your business (X-axis)
   - How complex they are to build/maintain (Y-axis)
4. **Review recommendations** for each quadrant to guide your decisions

## Technology Stack

- React 19
- Vite
- D3.js for visualization
- LocalStorage for persistence

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Part of Toolkit.PM

This tool is part of the Toolkit.PM collection - a suite of practical product management tools.


# Developer Profiles Dashboard

A modern, responsive React application built for CS-301L Lab 11. It displays a directory of developers with their skills, availability, and contact options.

## Technologies Used
- React (Vite)
- JavaScript (JSX)
- CSS Modules & Inline Styles

## How to Run
1. `npm install`
2. `npm run dev`

## Component Tree
App
├── Header
├── AboutMe
├── ProfileList
│   └── ProfileCard
│       ├── SkillList
│       │   └── SkillBadge
│       └── Contact Button
└── Footer

## Reflection Questions

**1. What is JSX, and why can the browser not run it directly?**
JSX (JavaScript XML) is a syntax extension for JavaScript that looks like HTML. The browser cannot run it directly because it is not valid JavaScript; it must first be transpiled (e.g., by Babel in Vite) into standard `React.createElement()` calls.

**2. Why must a component start with a capital letter, and why can it return only one root element?**
Components must start with a capital letter so React can distinguish them from standard HTML tags. A component can only return one root element because JSX is compiled into a single JavaScript function call.

**3. What is the difference between a prop and a normal variable? Why must a component never change its props?**
A normal variable is local to the component, while props are passed down from a parent to configure the child. Props are read-only to ensure unidirectional data flow; modifying them would cause unpredictable bugs.

**4. Why does every item in a map() list need a key, and why is the array index a poor key when items can be reordered?**
Keys help React identify which items have changed, been added, or been removed. Using the array index is poor because if the list is reordered, the keys will stay the same, causing React to incorrectly match the DOM elements.

**5. When would you choose a CSS Module, and when an inline style?**
Use CSS Modules for complex, reusable styling (like hover effects or media queries) to keep styles scoped. Use inline styles for dynamic, component-specific values calculated in JavaScript (like a progress bar width based on a prop).
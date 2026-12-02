# Schema-Driven Multi-Step Signup Flow

## Getting Started

To start the development server, run this command in your terminal:

```bash
npm run dev
```

And you can view the app preview at:
[Preview App]({URL})

## Project Structure

- `src/App.jsx`: start here.
- `src/schema/signupSchema.json`: the signup schema (provided; do not edit).
- `src/index.css`: ready-made styles; the available class names are listed at the top of the file.

---

## Problem statement

Write a React application that lets users sign up through a multi-step form, with the screens built from a provided JSON schema (schema-driven UI).

**Your task:** build a signup flow that collects user details across four screens, then shows a success screen with everything the user entered.

## Requirements

### 1. Multi-step signup flow

- Four separate screens for collecting user details: Name, Email, Date of Birth and Password
- A 'Back' button appears on every screen except the first, returning the user to the previous step
- A 'Next' button appears on every screen except the last, moving the user to the next step in the signup flow
- Input is required on every screen before proceeding to the next step
- The Email field must be validated for correct format before allowing the user to proceed. If invalid, display an appropriate error message and prevent navigation
- On the final screen, provide a Submit button
- After submitting, show a Success screen displaying the details entered by the user
- Form data must persist when navigating backwards and forwards between steps

### 2. Schema-driven UI

- The code should build the form UI from the JSON schema provided in `src/schema/signupSchema.json`, so fields, labels and behaviour are rendered dynamically instead of being hardcoded in the components
- Do not edit the schema to make your code work
- The schema uses different input types (`text`, `email`, `date`, `password`); render the right input for each type
- Adding a new step to the schema should not need any component changes

**Schema shape:** `signupSchema.steps` is a list of steps. Each step has `id`, `title` and `fields`. Each field has `name`, `label`, `type` and `rules`, and each rule has `rule` (`required` or `email`) and the `message` to show when it fails.

## Rules

Use plain React only; no additional packages are available. Write your solution in JavaScript. No routing is needed.

## Guidelines

- Ready-made styles are in `src/index.css`; the class names are listed at the top of the file.
- Keep the code modular and readable; small components with clear names.
- Run the app often as you build. A working partial flow scores better than a complete flow that doesn't run.
- Be ready to explain your component structure, where your state lives, and how validation works.

## Goals

Your code is evaluated on these, in order of importance:

1. **Idiomatic React:** components and hooks used following standard React patterns, even if not every feature is finished.
2. **Functional completeness:** the logic is heading the right way and the flow is at least 80% working: steps, Back and Next, required-field and email checks, persisted data, Submit and the Success screen.
3. **Schema-driven design:** screens rendered from the schema, with the right input for each field type, and no hardcoded step screens.

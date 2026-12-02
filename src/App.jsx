import signupSchema from './schema/signupSchema.json'

// The schema is already loaded as a JavaScript object.
// signupSchema.steps holds the four steps; see README.md for the requirements.

function App() {
  // TODO: build the multi-step signup flow using signupSchema.
  return (
    <main className="app">
      <p>Start here. The schema has {signupSchema.steps.length} steps.</p>
    </main>
  )
}

export default App

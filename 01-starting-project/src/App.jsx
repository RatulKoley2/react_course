import CoreConcept from "./components/CoreConcept";
import Header from "./components/Header/Header";
import TabButton from "./components/TabButton";

function App() {
  function clickHandeler(buttonText) {
    console.log(buttonText);
  }
  return (
    <div>
      <Header />
      <main>
        <h2>Time to get started!</h2>
      </main>
      <section id="core-concepts">
        <p>Core Concepts</p>
        <CoreConcept />
      </section>
      <section id="examples">
        <menu>
          <TabButton onSelect={() => clickHandeler('Component')}>Component</TabButton>
          <TabButton onSelect={() => clickHandeler('JSX')}>JSX</TabButton>
          <TabButton onSelect={() => clickHandeler('Prop')}>Prop</TabButton>
          <TabButton onSelect={() => clickHandeler('State')}>State</TabButton>
        </menu>
        <h4>Dynamic Content</h4>
      </section>
    </div>
  );
}
export default App;

import Header from "./Components/Header/Header.jsx";
import CoreConcept from "./Components/CoreConcepts.jsx";
import TabButton from "./Components/TabButton.jsx";
import { EXAMPLES } from "./data";
import { useState } from "react";
// array of three words , ['fundamental' , 'crucial' , 'core']
//const reactDescriptions = ["fundamental", "crucial", "core"];

// importing the CORE_CONCEPTS from data.js
import { CORE_CONCEPTS } from "./data";
import react from "react";

//function of generate random number
// function genRandomInt(Max) {
//   return Math.floor(Math.random() * (Max + 1));
// }

// dynamic image file attribute
//import reactImg from "./assets/react-core-concepts.png"; //(ignord because data.js file already imported that)

//importing the components images
//import componentsImg from "./assets/components.png"; /(ignord because data.js file already imported that)

// function Header() {
//   const description = reactDescriptions[genRandomInt(2)];

//   return (
//     <header>
//       <img src={reactImg} alt="Stylized atom" />
//       <h1>React Essentials</h1>
//       <p>
//         {description} React concepts you will need for almost any app you are
//         going to build!
//       </p>
//     </header>
//   );
// }

//Custom components (core concepts)

// IN REGULAR WAY
/*
function CoreConcept(props) {
  return (
    <li>
      <img src={props.image} alt={props.title} />
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </li>
  );
}
*/

// WITH DESTRUCTRUING
// function CoreConcept({ image, title, description }) {
//   return (
//     <li>
//       <img src={image} alt={image} />
//       <h3>{title}</h3>
//       <p>{description}</p>
//     </li>
//   );
// }

// the code gets shorten by spread operator (... CORE_CONCEPTS )
function App() {
  const [selectedTopic, setSelectedTopic] = useState("Components");
  console.log("App component rendered!");
  //let tabContent = "Please click any button above .... ";
  function handleSelect(selectedButton) {
    //selected Buttons = 'components' , 'jsx' , 'props' , 'state'
    //tabContent = selectedButton;
    //console.log("tabcontent value", tabContent);

    setSelectedTopic(selectedButton);

    console.log("selectedTopic variable : ", selectedTopic);
    console.log("selected button ", selectedButton);
    console.log("hey dev , selected!");
  }

  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            <CoreConcept
              title={CORE_CONCEPTS[0].title}
              description={CORE_CONCEPTS[0].description}
              image={CORE_CONCEPTS[0].image}
            />
            <CoreConcept {...CORE_CONCEPTS[1]} />
            <CoreConcept {...CORE_CONCEPTS[2]} />
            <CoreConcept {...CORE_CONCEPTS[3]} />
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton onSelect={() => handleSelect("Components")}>
              Components
            </TabButton>
            <TabButton onSelect={() => handleSelect("JSX")}>JSX</TabButton>
            <TabButton onSelect={() => handleSelect("Props")}>Props</TabButton>
            <TabButton onSelect={() => handleSelect("State")}>State</TabButton>
          </menu>
          <div id="tab-content">
            <h3>{EXAMPLES[selectedTopic].title}</h3>
            <p>{EXAMPLES[selectedTopic].description}</p>
            <pre>
              <code>{EXAMPLES[selectedTopic].code}</code>
            </pre>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

import PersonCard from "./components/PersonCard";
import Button from "./components/Button";
import './App.css'

function App() {
   function handleClick() {
    console.log("Button clicked!");
  }

  return (
    <>
     <Button text="Click me!" onClick={handleClick} />       
      <Button text="Click me too!" onClick={handleClick} /> 

    <div className="cards">
        <PersonCard name="Ada Lovelace" age={36} occupation="Mathematician & Writer" achievement="Wrote the first algorithm for a machine" />
        <PersonCard name="Fei-Fei Li" age={47} occupation="AI Professor & Entrepreneur" achievement="Created ImageNet, revolutionizing modern AI" />
        <PersonCard name="Lauren Sánchez" age={55} occupation="Journalist & Helicopter Pilot" achievement="First woman to fly in every region of the world as a helicopter pilot" />
      </div>
      
    </>
  )
}

export default App

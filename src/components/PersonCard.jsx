// import useState hook from React
// useState is a React Hook. 
// It lets a component "remember" information 
// If something is visible or not. 
// It gives you two things: a variable that stores a value
//  and a function to update that value. 
// When the value changes, React automatically re-renders the component
import { useState } from "react";
// import AchievementCard component from the same folder
import AchievementCard from "./AchievementCard";

import Button from "./Button";

function PersonCard({ name, age, occupation, achievement }) {
  // useState(false) means the AchievementCard is hidden at first
  // showAchievement stores true or false
  // setShowAchievement is the function that changes the value
  const [showAchievement, setShowAchievement] = useState(false);

  // when the button is clicked, setShowAchievement(true) makes showAchievement true
  function handleAchievement() {
    setShowAchievement(true);
    console.log("Button clicked!");
  }
  
  

  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Occupation: {occupation}</p>
      <Button text="Show Achievement" onClick={handleAchievement} />
      {/* if showAchievement is true, show the AchievementCard - if false, show nothing */}
      {showAchievement && <AchievementCard achievement={achievement} />}
    </div>
  );
}

export default PersonCard;
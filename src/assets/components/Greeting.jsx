import React from "react";

const Greeting = ({timeOFDay}) => {
  

  return timeOFDay === "morning" ? (
    <h2>Good Morning</h2>
  ) : (
    <h2>Good Afternoon</h2>
  );
};

export default Greeting;

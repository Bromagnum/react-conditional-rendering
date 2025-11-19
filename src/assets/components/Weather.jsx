import React from "react";

const Weather = ({temp}) => {
  
  if (temp < 15) {
    return <h2>Its cold</h2>;
  } else if (temp >= 15 && temp <= 25) {
    return <h2>Its nice outside</h2>;
  } else {
    return <h2>Its Hot outside</h2>;
  }
};

export default Weather;

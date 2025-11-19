// src/exercises/Ex1.js

import { useState, useEffect } from "react";

export default function Time() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timerId); // cleanup
  }, []);

  return <p>Heure actuelle : {time.toLocaleTimeString()}</p>;
}

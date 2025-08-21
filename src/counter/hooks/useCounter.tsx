import { useState } from 'react';

export const useCounter = (initialValue: number = 10) => {
  const [counter, setCounter] = useState(initialValue);

  const handleAdd = () => {
    setCounter(counter + 1);
  }

  const handleSubstract = () => {
    setCounter(c => c - 1);
  }

  const handleReset = () =>{
    setCounter(initialValue);
  }

  return {
    // Values
    counter,
    // Methods / Actions
    handleAdd,
    handleReset,
    handleSubstract
  }
}
import React, { useState } from 'react'

export default function NewStep({ onAdd }) {
    const [enteredStep, setEnteredStep] = useState('');

    function handleChange(event) {
        setEnteredStep(event.target.value);
    }

    function handleClick() {
      if(enteredStep.trim().length === 0) {
        return;
      }
      onAdd(enteredStep);
      setEnteredStep('');
    }

  return (
    <div className='flex items-center gap-4'>
        <input type='text' className='w-64 px-2 py-1 rounded-sm bg-stone-200' value={enteredStep} onChange={handleChange}/>
        <button className='text-stone-700 hover:text-stone-950' onClick={handleClick}>Add Step</button>
    </div>
  )
}

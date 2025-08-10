import React from "react";
import NewStep from "./NewStep";

export default function Steps({ steps, onAddStep, onDeleteStep }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-stone-700 mb-4">Steps</h2>
      <NewStep onAdd={onAddStep} />
      {steps.length === 0 && (
        <p className="text-stone-800 my-4">No steps added yet.</p>
      )}
      {steps.length > 0 && (
        <ul className="p-4 mt-8 rounded-md bg-stone-100">
          {steps.map((step) => (
            <li key={step.id} className="flex justify-between my-4">
              <span>{step.text}</span>
              <button className="text-stone-700 hover:text-red-500" onClick={() => onDeleteStep(step.id)}>
                Clear
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

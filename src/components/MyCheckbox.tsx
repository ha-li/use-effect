import { useEffect, useState } from 'react';


export function MyCheckbox() {
    const [checked, setChecked] = useState(false);

    // We want to alert the user to the new value, we can add an alert above the checkbox. 
    // This will block the checking of the input, 
    // so we don't get the alert of the new value which is actually what we want.
    // alert(`checked is ${checked.toString()}`)

    // To get the alert with the correct value, we want the alert after the render
    // of the component, as a side effect.
    // Use useEffect when a render causes a side effect, something that a function does that
    // isn't part of the return (the check box).
    // The return value is the component, which is a check box. The component is renders the UI,
    // but we want the component to do more than that. The other stuff we want the component to
    // do other than return a ui component is effects.

    // Examples of effects include: 
    //    - console logs, 
    //    - interact with a browser, 
    //    - call an API
    //    - save the resutls of the ui to a local storage
    //    - put the focus on a field

    // The effect is designed to happen after the render of the UI.
    // This ensures that the UI compoent rendering is not blocked by the effect, for a better user experience.

    // The effect will run each time a render happens, and of course a render happens each
    // time the component changes.
    useEffect( () => {
      alert(`checked is ${checked.toString()}`);
    });

    return (
      <>
        <input type='checkbox'
          checked={checked}
          onChange={() => setChecked(checked => !checked)}
        />
        { checked ? "checked" : "un-checked" } 
      </>
    )
}
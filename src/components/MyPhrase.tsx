import { useState, useEffect } from 'react';


// it is best practice to name your function component the
// same name as your file.
// Your component should not have an element of the same 
// name as your component. That would be the equivalent of
// a rcursive call.
export function MyPhrase() {
  const [val, set] = useState('');
  const [phrase, setPhrase] = useState('example phrase');

  const createPhrase = () => {
    setPhrase(val);
    set('');
  }


  // if we don't have a dependency array, then the effect is invoked
  // each time the component renders. This is usually too noisy.

  // With the dependency array, the effect is invoked only when
  // the variables in the dependency array changes.
  // This effect is invoked when 'val' changes, but the next 
  // effect is invoked when 'phrase' changes, so they will 
  // be invoked at different times.
  useEffect( () => {
    console.log(`typing ${val}`);
  }, [val])
  

  useEffect( () => {
    console.log(`saved phrase: ${phrase}`);
  }, [phrase])

  // we can also add an effect that is invoked only on the initial 
  // render and never after that. When the dependency array is
  // an empty array, no variables in it ever change, so it will only
  // execute on the initial display.
  // This is useful for initialization.
  useEffect( () => {
    console.log(`only once after initial load.`);
    // const welcomeChime = new Audio('https://www.soundjay.com/buttons/sounds/button-2.mp3');
    // welcomeChime.play();

    // if you return a function from the effect, the function 
    // will be invoked when the component is removed from the true
    return () => console.log(`good bye`);
  }, [])

  return (
    <>
      <label>Favorite Phrase:</label>
      <input 
        value={val}
        placeholder={phrase}   // this is ghost text
        onChange={e => set(e.target.value)}
      />
      <button onClick={createPhrase}>Send</button>
    </>
  );
}
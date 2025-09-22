import { useEffect, useState } from 'react';


export function MyCheckbox() {
    const [checked, setChecked] = useState(false);

    return (
        <input type='checkbox'
          value={checked}
          onChange={() => setChecked(checked => !checked)}
        />
    )
}
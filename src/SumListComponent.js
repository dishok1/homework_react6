import React, { useMemo } from 'react';

function SumListComponent({ numbers }) {
  
  const sum = useMemo(() => {
    console.log('Обчислення суми'); 
    return numbers.reduce((acc, n) => acc + n, 0);
  }, [numbers]);

  return (
    <div>
      <h3>Сума чисел: {sum}</h3>
      <p>Список: {numbers.join(', ')}</p>
    </div>
  );
}

export default SumListComponent;
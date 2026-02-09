import ListItemComponent from "./ListItemComponent";
import { useState, useCallback } from "react";

function ListComponent() {
  const [items, setItems] = useState(["Яблуко", "Груша", "Слива", "Вишня"]);

  const handleDelete = useCallback((value) => {
    setItems((list) => list.filter((v) => v !== value));
  }, []);
  return (
    <div>
      <h3>Список фруктів</h3>
      {items.map((item) => (
        <ListItemComponent key={item} value={item} onDelete={handleDelete} />
      ))}
    </div>
  );
}

export default ListComponent;

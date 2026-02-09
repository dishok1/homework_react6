import { memo } from "react";
import "./App.css";

const ListItemComponent = memo(function ListItem({ value, onDelete }) {
  console.log("Render ListItem", value);
  return (
    <div>
      <span>{value}</span>
      <button
        className="App-reset"
        onClick={() => onDelete(value)}
        aria-label={`Delete ${value}`}
      >
        Delete
      </button>
    </div>
  );
});

export default ListItemComponent;

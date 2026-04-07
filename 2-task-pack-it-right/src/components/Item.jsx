function Item({ item, onToggleItem, onDeleteItem }) {
  return (
    <li>
      <span
        style={{
          textDecoration: item.packed ? "line-through" : "none",
        }}
      >
        {item.description}
      </span>

      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => onToggleItem(item.id)}
      />

      <button onClick={() => onDeleteItem(item.id)}>X</button>
    </li>
  );
}

export default Item;
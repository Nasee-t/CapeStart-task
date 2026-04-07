function Stats({ items }) {
  const totalItems = items.length;

  const packedItems = items.filter((item) => item.packed).length;

  const percentage =
    totalItems === 0 ? 0 : Math.round((packedItems / totalItems) * 100);

  return (
    <footer>
      <p>
        You have {totalItems} items on your list, and you've already packed{" "}
        {packedItems} ({percentage}%)
      </p>
    </footer>
  );
}

export default Stats;
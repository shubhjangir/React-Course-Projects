export default function TabButton({ children, onSelect }) {
  // function handleClick() {
  //   console.log("hey dev");
  // }
  console.log("TabButton Component rendered ! ");
  return (
    <li>
      <button onClick={onSelect}>{children}</button>
    </li>
  );
}

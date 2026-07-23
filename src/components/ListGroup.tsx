// Note a component cannot return more than one element. If you want to return multiple elements, you need to wrap them in a parent element like a div or a React Fragment.
// we can do this quickly using: (Ctrl Shift P), wrap with abbreviation, div, Enter
// we can also use a React Fragment, by importing it from react and then replacing our div wrapper with a Fragment wrapper.
// or don't import Fragment and just use the shorthand syntax: <></> instead of <Fragment></Fragment>

function ListGroup() {
  const items = ["Phoenix", "Reyna", "Jett", "Sage", "Sova"];
  //const items: string[] = [];
  const getMessage = () => {
    return items.length === 0 ? <p>No items found</p> : null;
  };
  // note inside jss we can't write if statements or loops or logic, only expressions

  return (
    //markup box basically
    <>
      hello my name is ListGroup
      <br />
      <br />
      <h1>Hello from ListGroup Component</h1>
      <br />
      <br />
      {getMessage()}
      <ul className="list-group">
        {items.map((item) => (
          <li className="list-group-item">{item}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;


export default function SmallAuthorListItemes({author}) {
  const {name, age} = author;
  return (
    <>
      <p>Name: {name}</p>
      <p>age: {age}</p>
    </>
  )
}

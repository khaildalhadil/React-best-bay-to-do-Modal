import React from 'react'

export default function LargeAuthorListItmes({author}) {
  const  {name, age, country, books} = author;
  return (
    <>
      <h1>Name: {name}</h1>
      <p>age: {age}</p>
      <p>country: {country}</p>
      <p>books</p>
      <ul>
        {books.map((book, i) => <li key={i}>name: {book.name} pages: {book.pages}</li>)}
      </ul>
    </>
  )
}

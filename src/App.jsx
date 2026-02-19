import { useState , useEffect} from 'react'

import './App.css'


function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => setProducts(data.users))
      .catch((err) => console.error(err))
  }, [])


  return (
    <>
   <table border="2" className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
             <th>Last Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Image</th>
          </tr>
        </thead>

        <tbody>
          {products.filter((prod) => prod.age >= 10).map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.firstName}</td>
              <td>{prod.lastName}</td>
              <td>{prod.age}</td>
              <td>{prod.gender}</td>
              <td>{prod.email}</td>
              <td>
              <img src={prod.image} alt={prod.firstName} width="50" 
              style={{ cursor: "pointer" }}
              onClick={() => window.open(prod.thumbnail, "_blank")} />
              </td>
              
            </tr>
          ))}
        </tbody>
      </table>
      
        
    </>
  )
}

export default App

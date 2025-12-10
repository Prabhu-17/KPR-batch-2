import { Link } from "react-router-dom"

const Products = () => {
    const products=[
        {id:1,name:"Laptop",details:"All brands"},
        {id:2,name:"Mobiles",details:"All brands"},
        {id:3,name:"TV",details:"All brands"},
    ]
  return (
    <div>
        <h1>Products</h1>
        <ul>
            {products.map((p)=>(
               <li>
                    <Link to={`/products/${p.id}`}>
                        {p.name}
                    </Link>
               </li> 
            ))}
        </ul>

    </div>
  )
}
export default Products
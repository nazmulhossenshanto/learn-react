import { useState } from "react"
import Form from "./Form"
import ProductTable from "./ProductTable"

 
const ProductMangement = () => {
    const [products , setProducts] = useState([]);
    const handleProducts = (product)=>{
      const newProduct = [...products, product];
      setProducts(newProduct);
    }
  return (
    <div>
        <Form handleProducts={handleProducts}></Form>
        <ProductTable products={products}></ProductTable>
    </div>
  )
}

export default ProductMangement
 
 
 
const Form = ({handleProducts}) => {
    
    const handleForm = (e)=>{
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const price = form.price.value;
        const quantity = form.quantity.value;
        const newProduct = {
            name,
            price,
            quantity
        };
        handleProducts(newProduct);
    };
  return (
    <div className="space-y-3">
        <h1 className="text-2xl font-bold">Product Form</h1>
        <form action="" className="form space-y-3" onSubmit={handleForm}>
            <input   name="name"    className="input" type="text" placeholder="type Product name" /> <br />
            <input name="price" className="input" type="text" placeholder="type Product price" /><br />
            <input name="quantity" className="input" type="text" placeholder="type   quantity " /> <br />
            <button className="btn btn-accent" type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Form
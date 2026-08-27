 
const ProductTable = ({products}) => {
    console.log(products);
  return (
    <div>
        <h1 className="text-2xl font-bold">Proucts : {products.length}</h1>
         <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm my-10">
  <table className="w-full text-left text-sm ">

    {/* Table Header */}
    <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
      <tr>
        <th className="px-6 py-4 font-semibold">ID</th>
        <th className="px-6 py-4 font-semibold">Product Name</th>
        <th className="px-6 py-4 font-semibold">Product Price</th>
        <th className="px-6 py-4 font-semibold">Total Price</th>
      </tr>
    </thead>

    {/* Table Body */}
    <tbody className="divide-y divide-gray-200">

      {products.map((product, idx) => (
        <tr
          key={product.id || idx}
          className="hover:bg-gray-50 transition-colors"
        >
          <td className="px-6 py-4 font-medium text-gray-600">
            {idx + 1}
          </td>

          <td className="px-6 py-4 font-medium text-gray-900">
            {product.name}
          </td>

          <td className="px-6 py-4 text-gray-600">
            ৳{product.price}
          </td>

          <td className="px-6 py-4 font-semibold text-gray-900">
            ৳0
          </td>
        </tr>
      ))}

    </tbody>

  </table>
</div>
    </div>
  )
}

export default ProductTable
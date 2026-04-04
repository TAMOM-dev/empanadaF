// ProductList.jsx
import AddProductCard from "./AddProductCard"

const ProductList = ({ products = [], addProduct, onEdit, onDelete }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

            {/* Add card always first */}
            <AddProductCard addProduct={addProduct} />

            {/* Product cards */}
            {products.map(product => (
                <div
                    key={product.id}
                    className="bg-white border border-amber-200 rounded-xl p-4 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow"
                >
                    <div>
                        <h3 className="font-semibold text-gray-800 text-lg">{product.name}</h3>
                        <span className="text-amber-500 font-medium">${Number(product.price).toFixed(2)}</span>
                    </div>
                    <hr className="border-amber-100" />
                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(product)}
                            className="flex-1 border border-amber-400 text-amber-600 py-1.5 rounded-lg text-sm hover:bg-amber-50 transition-colors"
                        >
                            Edit
                        </button>
                        <button
                            onClick={() => onDelete(product.id)}
                            className="flex-1 bg-red-50 border border-red-200 text-red-500 py-1.5 rounded-lg text-sm hover:bg-red-100 transition-colors"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ProductList
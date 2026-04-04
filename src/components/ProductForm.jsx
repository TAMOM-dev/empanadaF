import { useState } from "react";

const ProductForm = ({ addProduct, onClose }) => {
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();
        addProduct({ name, price: Number(price) })

        setName('')
        setPrice('')
    
        if (onClose) onClose();
        
        
    }


    return (
        <form onSubmit={handleSubmit} className="bg-gray-50 w-sm flex flex-col items-center px-2 py-6 border border-amber-500" >
            <div className="flex justify-between items-center mb-4">
                <h2>Add Product</h2>
            </div>

            <div className="flex gap-4">
                <input className="w-36 border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 h-8 px-4"
                    type="text"
                    placeholder="Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input className="w-36 border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 h-8 px-4 "
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />

            </div>
            <div className="w-full flex justify-end">
                <button type="submit" className="bg-amber-500 text-white px-4 py-2 rounded items mt-6">Add</button>
            </div>
        </form>
    )

}

export const  EditProductForm = ({ product, updateProduct, onClose }) => {
    const [name, setName] = useState(product.name)   
    const [price, setPrice] = useState(product.price)  

    const handleSubmit = (e) => {
        e.preventDefault()
        updateProduct(product.id, { name, price: Number(price) })
        if (onClose) onClose()
    }

    return (
        <form onSubmit={handleSubmit} className="bg-gray-50 w-sm flex flex-col items-center px-2 py-6 border border-amber-500">
            <div className="flex justify-between items-center mb-4">
                <h2>Edit Product</h2>
            </div>

            <div className="flex gap-4">
                <input
                    className="w-36 border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 h-8 px-4"
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    className="w-36 border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 h-8 px-4"
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
            </div>

            <div className="w-full flex justify-end">
                <button type="submit" className="bg-amber-500 text-white px-4 py-2 rounded mt-6">
                    Save
                </button>
            </div>
        </form>
    )
}


export default ProductForm
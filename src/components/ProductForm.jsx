import { useState } from "react";

const ProductForm = ({ addProduct, onClose }) => {
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [errors, setErrors] = useState({})

    const validate = () => {
        const newErrors = {}
        if (!name.trim()) newErrors.name = 'Name is required'
        if (!price) newErrors.price = 'Price is required'
        else if (Number(price) <= 0) newErrors.price = 'Price must be greater than 0'
        return newErrors
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const newErrors = validate()
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)  // 👈 show errors, stop submit
            return
        }
        addProduct({ name, price: Number(price) })
        setName('')
        setPrice('')
        if (onClose) onClose()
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
                    onChange={(e) => {
                            setName(e.target.value)
                            if (errors.name) setErrors({ ...errors, name: '' })  // clear on type
                        }}
                />
                {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name}</span>}
                <input className="w-36 border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 h-8 px-4 "
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => {
                            setPrice(e.target.value)
                            if (errors.price) setErrors({ ...errors, price: '' })  // clear on type
                        }}
                />
                {errors.price && <span className="text-red-500 text-xs mt-1">{errors.price}</span>}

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
    const [errors, setErrors] = useState({})

    const validate = () => {
        const newErrors = {}
        if (!name.trim()) newErrors.name = 'Name is required'
        if (!price) newErrors.price = 'Price is required'
        else if (Number(price) <= 0) newErrors.price = 'Price must be greater than 0'
        return newErrors
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const newErrors = validate()
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }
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
                    onChange={(e) => {
                            setName(e.target.value)
                            if (errors.name) setErrors({ ...errors, name: '' })
                        }}
                />
                {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name}</span>}
                <input
                    className="w-36 border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 h-8 px-4"
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => {
                            setPrice(e.target.value)
                            if (errors.price) setErrors({ ...errors, price: '' })
                        }}
                />
                {errors.price && <span className="text-red-500 text-xs mt-1">{errors.price}</span>}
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
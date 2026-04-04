import { useState } from "react";

const ProductForm = ({ addProduct }) => {
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();
        addProduct({ name, price: Number(price) })

        setName('')
        setPrice('')

        if (onclose) onclose();
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Create Product</h2>

            <input 
                type="text"
                placeholder="Name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input 
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <button type="submit">Save</button>
        </form>
    )
}

export default ProductForm
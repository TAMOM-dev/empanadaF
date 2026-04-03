import { useState  } from "react";

export const useProduct = () => {
    const [product, setProduct] = useState([])

    // Manipulation of products
    const addProduct = (product) => {
        setProduct([...product, {...product, id: Date.now() }])
    }

    const updateProduct = (id, updatedProduct) => {
        setProduct(product.map(p => p.id === id ? { ...p, ...updatedProduct } : p))
    }

    const deleteProduct = (id) => {
        setProduct(product.filter(p => p.id !== id))
    }

    return { 
        product,
        addProduct,
        updateProduct,
        deleteProduct
     }
}
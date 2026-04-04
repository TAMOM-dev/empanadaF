import { Search } from "lucide-react"
import ProductList from "./ProductList"
import { useProduct } from "../hooks/useProduct"
import { useState } from "react"

export default function Menu() {
    const { product, deleteProduct, addProduct, updateProduct } = useProduct()
    const [search, setSearch] = useState('') 

    // filter products by name
    const filteredProducts = product.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
    )

    return ( 
        <div className=" m-20">
            <div className="flex justify-between">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">Menu</h2>

                {/* Search bar and filters */}
                <SearchBar search={search} setSearch={setSearch} />
            </div>
            
            <div className="mt-20">
                <ProductList 
                    products={filteredProducts}
                    onDelete={deleteProduct}
                    addProduct={addProduct}
                    updateProduct={updateProduct}
                />
            </div>


        </div>
        
    )
}

function SearchBar({ search, setSearch }) {  // 👈 receive props
    return (
        <div className="flex relative px-4">
            <Search 
                className="absolute left-6 top-1/3 transform -translate-y-1/2 text-amber-500"
                strokeWidth={1}
            />
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}  // 👈 update state on type
                placeholder="Search products..."
                className="bg-white text-amber-900 placeholder:text-amber-500 border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 h-8 px-8"
            />
        </div>
    )
}
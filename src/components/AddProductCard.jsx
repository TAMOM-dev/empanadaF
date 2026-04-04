// AddProductCard.jsx
import { Plus } from "lucide-react"
import { useState } from "react"
import ProductForm from "./ProductForm"

export default function AddProductCard({ addProduct }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            {/* The card */}
            <div
                onClick={() => setIsOpen(true)}
                className="bg-white border-2 border-dashed border-amber-300 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-amber-50 hover:border-amber-400 transition-colors min-h-36"
            >
                <Plus className="text-amber-400" strokeWidth={1} size={32} />
                <span className="text-amber-400 text-sm">Add Product</span>
            </div>

            {/* Modal */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                    onClick={() => setIsOpen(false)}
                >
                    <div onClick={(e) => e.stopPropagation()}>
                        <ProductForm
                            addProduct={addProduct}
                            onClose={() => setIsOpen(false)}
                        />
                    </div>
                </div>
            )}
        </>
    )
}
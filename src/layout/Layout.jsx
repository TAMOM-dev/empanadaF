import Navbar from '../components/Navbar'

export default function Layout({ children }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-6">
                {children}
            </main>
        </div>
    )
}
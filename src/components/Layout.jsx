import Sidebar from "./Sidebar"

export default function Layout({ children }) {
  return (
    <div className="flex h-screen bg-[#0d0d0d] text-white">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6">
        {children}
      </main>
    </div>
  )
}

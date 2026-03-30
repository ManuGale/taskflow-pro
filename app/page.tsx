import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex items-center justify-center h-screen bg-gray-100">
        <h1 className="text-3xl font-bold">TaskFlow Pro 🚀</h1>
      </main>
    </>
  );
}

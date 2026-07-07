export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* Navigation */}
      <nav className="flex justify-between items-center px-10 py-6 shadow">
        <h1 className="text-2xl font-bold text-blue-900">
          Liam Energy
        </h1>

        <div className="space-x-8">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Products</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-32 px-8 bg-blue-950 text-white">

        <h2 className="text-6xl font-bold mb-6">
          Liam Terra Energy Trading FZCO
        </h2>

        <p className="text-xl max-w-3xl mx-auto">
          Your trusted partner for energy, industrial equipment,
          technical supplies and global trading solutions.
        </p>

        <button className="mt-10 bg-yellow-500 px-8 py-4 rounded-lg font-semibold text-black hover:bg-yellow-400">
          Contact Us
        </button>

      </section>

    </main>
  );
}
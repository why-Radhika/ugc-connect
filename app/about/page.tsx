import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      
      {/* Simple Navbar (Reused) */}
      <nav className="w-full py-6 px-8 flex justify-between items-center bg-white border-b border-gray-100">
        <Link href="/" className="text-2xl font-bold text-primary font-heading">UGC Connect</Link>
        <Link href="/" className="text-gray-600 hover:text-primary font-medium">← Back to Home</Link>
      </nav>

      {/* About Content */}
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-8 text-dark">
          Revolutionizing the way content is made.
        </h1>
        
        <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
          <p>
            <span className="font-bold text-primary">UGC Connect</span> was born from a simple observation: 
            Brands need authentic content, Creators enjoy filming but hate editing, and Editors are looking for steady work.
          </p>
          <p>
            Traditional marketplaces force one person to do everything. We believe in specialization.
          </p>
        </div>

        {/* Mission Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <div className="p-8 bg-purple-50 rounded-2xl">
            <h3 className="text-xl font-bold mb-4 text-primary">Our Mission</h3>
            <p className="text-gray-600">To build the world's most efficient engine for high-performing video ads by connecting the right talent at the right time.</p>
          </div>
          <div className="p-8 bg-teal-50 rounded-2xl">
            <h3 className="text-xl font-bold mb-4 text-accent">Our Vision</h3>
            <p className="text-gray-600">A world where creators get paid to be themselves, and brands can scale trust instantly.</p>
          </div>
        </div>

        {/* Team / Founder Placeholder */}
        <div className="mt-20 border-t pt-10">
          <h3 className="text-2xl font-bold mb-6">Meet the Team</h3>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
            <div>
              <p className="font-bold text-dark">Founder Name</p>
              <p className="text-gray-500 text-sm">Head of Product</p>
            </div>
          </div>
        </div>

      </div>
      
    </main>
  );
}
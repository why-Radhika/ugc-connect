"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  // 1. STATE MANAGEMENT
  // Tracks which role button was clicked (opens the modal)
  const [selectedRole, setSelectedRole] = useState<"creator" | "editor" | "brand" | null>(null);
  
  // Tracks the loading state during submission
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Tracks the form input values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    portfolio: "",
    details: "", 
  });

  // 2. HELPER FUNCTIONS
  // Handles typing in inputs
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Closes the modal and resets the selected role
  const closeForm = () => setSelectedRole(null);

  // 3. THE SUBMISSION LOGIC (Connects to /api/submit)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Stop page refresh
    setIsSubmitting(true); // Disable button & show loading text

    try {
      // Send data to our backend API Route
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          role: selectedRole,
          portfolio: formData.portfolio,
          details: formData.details
        }),
      });

      if (response.ok) {
        alert("Success! We have received your application.");
        closeForm();
        setFormData({ name: "", email: "", portfolio: "", details: "" }); // Reset form
      } else {
        const errorData = await response.json();
        alert(`Something went wrong: ${errorData.error || "Please try again."}`);
      }
    } catch (error) {
      alert("Error submitting form. Please check your internet connection.");
    } finally {
      setIsSubmitting(false); // Re-enable button
    }
  };

  return (
    <main className="min-h-screen flex flex-col font-sans relative">
      
      {/* --- 1. NAVIGATION BAR --- */}
      <nav className="fixed top-0 w-full z-40 bg-white/90 backdrop-blur-sm shadow-sm py-4 px-8 flex justify-between items-center">
        <div className="text-2xl font-bold text-primary font-heading tracking-tight cursor-pointer">
          UGC Connect
        </div>
        <div className="space-x-8 hidden md:flex items-center font-medium">
          <Link href="/" className="text-primary font-bold">Home</Link>
          <Link href="/about" className="hover:text-primary transition text-gray-600">About Us</Link>
          <a href="#how-it-works" className="hover:text-primary transition text-gray-600">How it Works</a>
          <button onClick={() => alert("Login coming in Phase 3")} className="px-6 py-2 border-2 border-primary text-primary rounded-full hover:bg-primary hover:text-white transition font-bold cursor-pointer">
            Login
          </button>
        </div>
      </nav>

      {/* --- 2. HERO SECTION --- */}
      <section className="pt-32 pb-20 px-4 bg-linear-to-b from-white via-purple-50 to-white text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-block px-4 py-1 bg-purple-100 text-primary rounded-full text-sm font-bold mb-4 animate-pulse">
            🚀 The #1 Marketplace for Authentic Content
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight text-dark">
            Where UGC Creators, Editors <br/> <span className="text-primary">& Brands</span> Connect
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Stop juggling DMs and emails. Get vetted creators, professional editors, and ambitious brands—all in one ecosystem.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
            <button onClick={() => setSelectedRole("creator")} className="cursor-pointer px-8 py-4 bg-primary text-white text-lg font-bold rounded-full shadow-lg shadow-purple-200 hover:scale-105 transition transform">
              I'm a Creator
            </button>
            <button onClick={() => setSelectedRole("editor")} className="cursor-pointer px-8 py-4 bg-accent text-white text-lg font-bold rounded-full shadow-lg shadow-teal-200 hover:scale-105 transition transform">
              I'm an Editor
            </button>
            <button onClick={() => setSelectedRole("brand")} className="cursor-pointer px-8 py-4 bg-secondary text-white text-lg font-bold rounded-full shadow-lg shadow-red-200 hover:scale-105 transition transform">
              I'm a Brand
            </button>
          </div>

          <div className="pt-8 text-sm text-gray-400 font-semibold tracking-wider uppercase">
            Phase 1 Beta • Join the Waitlist
          </div>
        </div>
      </section>

      {/* --- 3. HOW IT WORKS SECTION --- */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4 text-dark">How UGC Connect Works</h2>
            <p className="text-gray-500">Choose your path and start collaborating.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Creator Track */}
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-primary/30 hover:shadow-xl transition duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-2xl mb-6">📱</div>
              <h3 className="text-2xl font-bold text-dark mb-4 font-heading">For Creators</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2"><span>1️⃣</span> Sign up & build profile</li>
                <li className="flex gap-2"><span>2️⃣</span> Get matched with brands</li>
                <li className="flex gap-2"><span>3️⃣</span> Film content (no editing!)</li>
                <li className="flex gap-2"><span>4️⃣</span> Get paid & repeat</li>
              </ul>
            </div>

            {/* Editor Track */}
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-accent/30 hover:shadow-xl transition duration-300">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-2xl mb-6">🎥</div>
              <h3 className="text-2xl font-bold text-dark mb-4 font-heading">For Editors</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2"><span>1️⃣</span> Showcase editing portfolio</li>
                <li className="flex gap-2"><span>2️⃣</span> Receive raw footage</li>
                <li className="flex gap-2"><span>3️⃣</span> Polish & add magic</li>
                <li className="flex gap-2"><span>4️⃣</span> Build long-term clients</li>
              </ul>
            </div>

            {/* Brand Track */}
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-secondary/30 hover:shadow-xl transition duration-300">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-2xl mb-6">🚀</div>
              <h3 className="text-2xl font-bold text-dark mb-4 font-heading">For Brands</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2"><span>1️⃣</span> Post campaign needs</li>
                <li className="flex gap-2"><span>2️⃣</span> Match with vetted talent</li>
                <li className="flex gap-2"><span>3️⃣</span> Get ready-to-post ads</li>
                <li className="flex gap-2"><span>4️⃣</span> Scale ROI faster</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- 4. FOOTER --- */}
      <footer className="bg-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold font-heading mb-4 text-white">UGC Connect</h3>
            <p className="text-gray-400 max-w-sm">The first marketplace connecting the entire content triangle: Creators, Editors, and Brands.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Platform</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/about" className="hover:text-primary transition">About Us</Link></li>
              <li><a href="#" className="hover:text-primary transition">Pricing (Coming Soon)</a></li>
              <li><a href="#" className="hover:text-primary transition">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-primary transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center text-gray-600 text-sm mt-12 pt-8 border-t border-gray-800">
          © 2026 UGC Connect. All rights reserved.
        </div>
      </footer>

      {/* --- 5. INTERACTIVE FORM MODAL --- */}
      {selectedRole && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-in zoom-in-95 duration-200">
            
            {/* Close Button */}
            <button 
              onClick={closeForm}
              className="absolute top-4 right-4 text-gray-400 hover:text-dark text-xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
            >
              ✕
            </button>

            {/* Modal Header */}
            <h2 className="text-3xl font-bold font-heading mb-2 text-dark capitalize">
              Join as {selectedRole === 'brand' ? 'a Brand' : `an ${selectedRole}`}
            </h2>
            <p className="text-gray-500 mb-6 text-sm">
              {selectedRole === 'creator' && "Showcase your authentic content skills."}
              {selectedRole === 'editor' && "Find brands that need your editing magic."}
              {selectedRole === 'brand' && "Find the perfect talent for your campaign."}
            </p>

            {/* The Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  onChange={handleInputChange}
                />
              </div>

              {/* Dynamic Field: Changes based on role */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  {selectedRole === 'brand' ? 'Company Website' : 'Portfolio Link'}
                </label>
                <input 
                  type="url" 
                  name="portfolio"
                  value={formData.portfolio}
                  placeholder={selectedRole === 'brand' ? 'https://mybrand.com' : 'TikTok/Instagram Link'}
                  className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  onChange={handleInputChange}
                />
              </div>

              {/* Dynamic Text Area */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  {selectedRole === 'creator' && "Equipment (Camera, Lighting, etc.)"}
                  {selectedRole === 'editor' && "Software (Premiere, CapCut, etc.)"}
                  {selectedRole === 'brand' && "What kind of content do you need?"}
                </label>
                <textarea 
                  name="details"
                  rows={3}
                  value={formData.details}
                  className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  onChange={handleInputChange}
                ></textarea>
              </div>

              {/* Submit Button with Loading State */}
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:brightness-110 transition shadow-lg mt-4 disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer flex justify-center items-center"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Submit Application"
                )}
              </button>

            </form>
          </div>
        </div>
      )}

    </main>
  );
}
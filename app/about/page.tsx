export default function AboutPage() {
  return (
    <main className="bg-white text-black min-h-screen px-6 pt-12 pb-4 flex flex-col justify-start">
      <section className="max-w-6xl mx-auto flex-grow">
        <h1 className="text-4xl font-bold mb-6 text-center">About Us</h1>
        <div className="space-y-6 text-lg leading-relaxed">
          <p>
            <strong>Global Hotel Affiliate</strong> is a curated platform showcasing premium hotel deals across Nairobi and beyond. We partner with trusted brands to help travelers discover the best stays at the best prices — whether you're planning a business trip, a vacation, or a weekend getaway.
          </p>
          <p>
            Our mission is simple: we make travel easier, smarter, and more rewarding. By combining affiliate partnerships with handpicked recommendations, we ensure every visitor finds comfort, value, and convenience — all in one place.
          </p>
          <p>
            Whether you're browsing from home or booking on the go, we're here to guide your journey. Welcome to a better way to stay.
          </p>
          <p className="pt-6 text-base text-blue-800 italic text-center">
            Thank you for choosing Global Hotel Affiliate — your trusted gateway to unforgettable stays.
          </p>
        </div>
      </section>
    </main>
  );
}
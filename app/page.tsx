"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChatBubbleLeftRightIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { toast } from "react-hot-toast";

export default function HomePage() {
  const [showChat, setShowChat] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchTriggered, setSearchTriggered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowChat(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const hotels = [
    {
      id: "movenpick",
      name: "Movenpick Hotel & Residences",
      description: "Up to 15% off stays, including breakfast. Use promo code: Nacohills.",
      image: "/images/movenpick-room.webp",
      imageAlt: "Guest room with a bed, red curtains, and window seating",
    },
    {
      id: "tribe",
      name: "Tribe Hotel",
      description: "Up to 20% off. Meaning boutique, personalized service. Use promo code: Nacob10.",
      image: "/images/tribe-lobby.webp",
      imageAlt: "The lobby at Tribe Hotel in Nairobi",
      photoCredit: { author: "Sdkb", source: "https://commons.wikimedia.org/wiki/File:Tribe_Hotel_lobby.jpg" },
    },
    {
      id: "fairmont",
      name: "Fairmont The NorFolk",
      description: "Up to 25% off. Premier location offering timeless elegance. Use promo code: Nacob25.",
      image: "/images/fairmont-norfolk.webp",
      imageAlt: "Exterior of Fairmont The Norfolk in Nairobi",
      photoCredit: { author: "Bahnfrend", source: "https://commons.wikimedia.org/wiki/File:Fairmont_The_Norfolk_(Nairobi),_2025_(01).jpg" },
    },
  ];

  const filteredHotels = hotels.filter((hotel) =>
    hotel.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (searchTriggered && filteredHotels.length === 0) {
      toast.error("No hotels matched your search.");
    }
  }, [searchTriggered, filteredHotels]);

  const articles = [
    {
      title: "Top 5 Boutique Hotels in Nairobi",
      excerpt: "Discover Nairobi’s most unique and stylish boutique hotels for your next stay.",
    },
    {
      title: "How to Maximize Booking.com Deals",
      excerpt: "Tips and tricks to unlock the best affiliate discounts and seasonal offers.",
    },
    {
      title: "Why Nairobi Is Africa’s Rising Travel Hub",
      excerpt: "Explore the culture, cuisine, and experiences that make Nairobi a must-visit destination.",
    },
  ];

  return (
    <main className="bg-[#1e3a8a] text-white min-h-screen px-4 py-12 relative">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-6xl font-extrabold mb-4 tracking-wide text-white">NAIROBI</h1>
        <h2 className="text-2xl font-semibold mb-2 text-blue-100">Hotel Deals</h2>
        <p className="text-lg mb-6 text-gray-100">
          Explore a curated selection of top-rated Nairobi hotels with exclusive Booking.com deals.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4 mt-4">
          <input
            type="text"
            placeholder="Find Your Stay"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 rounded bg-white text-black font-bold border border-white w-full md:w-64"
          />
          <Button
            variant="default"
            className="bg-blue-500 text-white px-6 py-2 text-lg font-bold transition duration-300 hover:bg-blue-600 hover:scale-105"
            onClick={() => setSearchTriggered(true)}
          >
            Search
          </Button>
        </div>
      </section>

      {/* Showcased Hotels */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-white">Showcased Hotels</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {(searchTriggered ? filteredHotels : hotels).map((hotel) => (
            <div
              key={hotel.id}
              className="bg-slate-100 text-blue-900 rounded-lg shadow-md p-6 transform transition duration-300 hover:scale-[1.02] hover:ring-2 hover:ring-blue-300"
            >
              <figure className="mb-4">
                <div className="relative aspect-video overflow-hidden rounded-md bg-slate-200">
                  <Image
                    src={hotel.image}
                    alt={hotel.imageAlt}
                    fill
                    sizes="(min-width: 1152px) 350px, (min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                {hotel.photoCredit && (
                  <figcaption className="mt-2 text-xs text-slate-600">
                    <a href={hotel.photoCredit.source} className="underline">{hotel.photoCredit.author} / Wikimedia Commons</a>
                    {" · "}
                    <a href="https://creativecommons.org/licenses/by-sa/4.0/" className="underline">CC BY-SA 4.0</a>
                    {" · Resized and display cropped"}
                  </figcaption>
                )}
              </figure>
              <h3 className="text-xl font-bold mb-2">{hotel.name}</h3>
              <p className="text-sm text-gray-800 mb-4">{hotel.description}</p>
              <Link href={`/hotels/${hotel.id}`}>
                <Button variant="default" className="transition duration-300 hover:scale-105">
                  View Deal
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Articles Section */}
      <section className="max-w-6xl mx-auto mt-20">
        <h2 className="text-3xl font-bold mb-8 text-center text-white">Travel Articles</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <div
              key={index}
              className="bg-slate-100 text-blue-900 rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold mb-2">{article.title}</h3>
              <p className="text-sm text-gray-800 mb-4">{article.excerpt}</p>
              <Button variant="default">Read More</Button>
            </div>
          ))}
        </div>
      </section>

      {/* Floating Chat Icon */}
      {!showChat && (
        <button
          onClick={() => setShowChat(true)}
          className="fixed bottom-6 right-6 bg-[#1E90FF] text-white p-3 rounded-full shadow-lg hover:scale-105 transition"
          aria-label="Open chat"
        >
          <ChatBubbleLeftRightIcon className="h-6 w-6" />
        </button>
      )}

      {/* Chat Popup */}
      {showChat && (
        <div className="fixed bottom-6 right-6 bg-white border border-gray-300 rounded-lg shadow-lg p-4 w-72 animate-fade-in">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2 text-blue-900 font-semibold">
              <ChatBubbleLeftRightIcon className="h-5 w-5 text-[#1E90FF]" />
              Live Chat
            </div>
            <button onClick={() => setShowChat(false)}>
              <XMarkIcon className="h-5 w-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <p className="text-sm text-blue-900">💬 Need help? Chat with a live agent now.</p>
          <button className="bg-[#1E90FF] text-white px-4 py-2 rounded hover:bg-blue-600 transition mt-2 font-semibold">
            Start Chat
          </button>
        </div>
      )}
    </main>
  );
}
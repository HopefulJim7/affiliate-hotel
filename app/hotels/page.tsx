'use client';

import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import Image from 'next/image';
import { FaHotel, FaStar } from 'react-icons/fa';

type Hotel = {
  _id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  amenities: string[];
  imageUrl?: string | null;
};

function HotelPhoto({ hotel, className }: { hotel: Hotel; className: string }) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const imageUrl = hotel.imageUrl?.trim();

  return (
    <div className={`relative grid place-items-center overflow-hidden bg-slate-100 ${className}`}>
      {imageUrl && imageUrl !== failedUrl ? (
        <Image
          src={imageUrl}
          alt={hotel.name}
          fill
          unoptimized
          className="object-cover"
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : (
        <FaHotel aria-hidden="true" className="h-10 w-10 text-slate-400" />
      )}
    </div>
  );
}

export default function HotelsPage() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [filteredHotels, setFilteredHotels] = useState<Hotel[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await fetch('/api/hotels');
        if (!res.ok) throw new Error('Failed to fetch hotels');
        const data: Hotel[] = await res.json();
        setHotels(data);
        setFilteredHotels(data);
      } catch (err: any) {
        setError(err.message);
        toast.error('Could not load hotels.');
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  useEffect(() => {
    const query = search.toLowerCase();
    const results = hotels.filter(hotel =>
      hotel.name.toLowerCase().includes(query) ||
      hotel.location.toLowerCase().includes(query)
    );
    setFilteredHotels(results);
  }, [search, hotels]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <Toaster position="top-right" />
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-900">Available Hotels</h1>

      <div className="flex flex-wrap gap-4 mb-6 justify-center">
        <input
          type="text"
          placeholder="Search by name or location..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 min-w-[250px] px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-sky-500"
        />
        <select
          onChange={e => setSearch(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-full"
        >
          <option value="">All Locations</option>
          {[...new Set(hotels.map(h => h.location))].map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      {loading && <p className="text-center text-gray-500">Loading hotels...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}
      {!loading && filteredHotels.length === 0 && (
        <p className="text-center text-gray-500">No hotels match your search.</p>
      )}

      {selectedHotel && (
        <div className="bg-white border rounded-lg shadow p-6 mb-10 max-w-3xl mx-auto">
          <HotelPhoto hotel={selectedHotel} className="w-full h-64 rounded mb-4" />
          <h2 className="text-3xl font-bold mb-2">{selectedHotel.name}</h2>
          <p className="text-gray-600 mb-2">{selectedHotel.location}</p>
          <div className="flex items-center mb-2">
            {Array.from({ length: 5 }, (_, i) => (
              <FaStar
                key={i}
                className={i < Math.round(selectedHotel.rating) ? "text-yellow-500" : "text-gray-300"}
              />
            ))}
            <span className="ml-2 text-sm text-gray-700">{selectedHotel.rating.toFixed(1)}</span>
          </div>
          <p className="text-green-600 font-bold text-lg mb-4">
            {selectedHotel.price.toLocaleString('en-US', {
              style: 'currency',
              currency: 'USD',
            })}
          </p>
          <h3 className="text-xl font-semibold mb-2">Amenities</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            {selectedHotel.amenities.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
          <button
            onClick={() => setSelectedHotel(null)}
            className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Back to Listings
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHotels.map(hotel => (
          <div
            key={hotel._id}
            className="border p-4 rounded shadow bg-white cursor-pointer hover:shadow-lg transition"
            onClick={() => setSelectedHotel(hotel)}
          >
            <HotelPhoto hotel={hotel} className="w-full h-48 rounded mb-3" />
            <h2 className="text-xl font-semibold text-blue-900">{hotel.name}</h2>
            <p className="text-sm text-gray-600">{hotel.location}</p>
            <div className="flex items-center my-1">
              {Array.from({ length: 5 }, (_, i) => (
                <FaStar
                  key={i}
                  className={i < Math.round(hotel.rating) ? "text-yellow-500" : "text-gray-300"}
                />
              ))}
              <span className="ml-2 text-sm text-gray-700">{hotel.rating.toFixed(1)}</span>
            </div>
            <p className="text-green-600 font-bold">
              {hotel.price.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
              })}
            </p>
            <ul className="text-sm text-gray-700 mt-2 list-disc list-inside">
              {hotel.amenities.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
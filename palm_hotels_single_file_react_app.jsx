import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

// PalmHotelsApp.jsx
// Single-file React component for a small hotel booking site (Palm Hotels)
// Locations: Manali, Jaisalmer, Jaipur
// Features: listing, booking form, UPI payment QR & deep-link (uses provided mobile number), contact info
// Tailwind CSS assumed to be available in the host project.

export default function PalmHotelsApp() {
  const CONTACT_NUMBER = '7976449927';
  const UPI_VPA_PLACEHOLDER = `${CONTACT_NUMBER}@upi`; // replace with real VPA if you have one (e.g. merchant@okaxis)

  const locations = [
    {
      id: 'manali',
      title: 'Palm Hotels — Manali',
      city: 'Manali',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=60',
      rooms: [
        { id: 'm1', name: 'Standard Room', price: 1999, maxGuests: 2 },
        { id: 'm2', name: 'Deluxe Room', price: 2999, maxGuests: 3 },
        { id: 'm3', name: 'Family Suite', price: 4999, maxGuests: 5 },
      ],
    },
    {
      id: 'jaisalmer',
      title: 'Palm Hotels — Jaisalmer',
      city: 'Jaisalmer',
      image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=60',
      rooms: [
        { id: 'j1', name: 'Heritage Room', price: 1599, maxGuests: 2 },
        { id: 'j2', name: 'Courtyard Room', price: 2499, maxGuests: 3 },
        { id: 'j3', name: 'Desert Family Suite', price: 3999, maxGuests: 6 },
      ],
    },
    {
      id: 'jaipur',
      title: 'Palm Hotels — Jaipur',
      city: 'Jaipur',
      image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=60',
      rooms: [
        { id: 'ja1', name: 'City View Room', price: 1799, maxGuests: 2 },
        { id: 'ja2', name: 'Royal Deluxe', price: 3299, maxGuests: 3 },
        { id: 'ja3', name: 'Family Heritage Suite', price: 5499, maxGuests: 6 },
      ],
    },
  ];

  const [selectedLocation, setSelectedLocation] = useState(locations[0]);
  const [selectedRoom, setSelectedRoom] = useState(locations[0].rooms[0]);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingData, setBookingData] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: CONTACT_NUMBER,
    checkin: '',
    checkout: '',
    guests: 1,
    roomId: selectedRoom.id,
  });

  function currency(n) {
    return `₹${n.toLocaleString()}`;
  }

  function openBooking(location, room) {
    setSelectedLocation(location);
    setSelectedRoom(room);
    setForm((f) => ({ ...f, roomId: room.id }));
    setShowBooking(true);
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function calculateNights(ci, co) {
    if (!ci || !co) return 0;
    const a = new Date(ci);
    const b = new Date(co);
    const diff = Math.ceil((b - a) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }

  function getRoomById(location, roomId) {
    return location.rooms.find((r) => r.id === roomId);
  }

  function submitBooking(e) {
    e.preventDefault();
    const room = getRoomById(selectedLocation, form.roomId);
    const nights = calculateNights(form.checkin, form.checkout) || 1;
    const total = room.price * nights;
    const bookingId = `PH-${Date.now().toString().slice(-6).toUpperCase()}`;

    const b = {
      id: bookingId,
      name: form.name || 'Guest',
      email: form.email,
      phone: form.phone,
      location: selectedLocation.city,
      room: room.name,
      nights,
      total,
      checkin: form.checkin,
      checkout: form.checkout,
      guests: form.guests,
      paymentStatus: 'pending',
    };

    setBookingData(b);
    setShowBooking(false);
    // In a real app: send booking to backend and generate order + UPI intent.
  }

  // UPI deep-link (merchant VPA). We use a placeholder VPA derived from the phone number. Replace with real merchant VPA if available.
  function upiDeepLink(amount, note = '') {
    const pa = UPI_VPA_PLACEHOLDER; // payee VPA (virtual payment address)
    const pn = 'Palm Hotels';
    const am = (amount || 0).toFixed(2);
    const tr = `PH${Date.now()}`;
    const url = `upi://pay?pa=${encodeURIComponent(pa)}&pn=${encodeURIComponent(pn)}&am=${encodeURIComponent(am)}&cu=INR&tn=${encodeURIComponent(note)}&tr=${encodeURIComponent(tr)}`;
    return url;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-extrabold text-pink-600">Palm Hotels</div>
            <div className="hidden md:flex gap-3 text-sm text-gray-600">
              <div>Manali</div>
              <div>Jaisalmer</div>
              <div>Jaipur</div>
            </div>
          </div>
          <div className="text-sm text-gray-700">
            Contact: <a href={`tel:${CONTACT_NUMBER}`} className="font-semibold text-pink-600">{CONTACT_NUMBER}</a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <section className="grid md:grid-cols-3 gap-6">
          {locations.map((loc) => (
            <div key={loc.id} className="bg-white rounded-2xl shadow p-4">
              <img src={loc.image} alt={loc.title} className="w-full h-40 object-cover rounded-lg mb-3" />
              <h3 className="text-xl font-semibold">{loc.title}</h3>
              <p className="text-sm text-gray-500 mb-3">Perfect for night stays, vacations — couples, families, and groups welcome.</p>
              <div className="flex flex-wrap gap-2">
                {loc.rooms.map((r) => (
                  <div key={r.id} className="w-full sm:w-1/2">
                    <div className="border rounded-lg p-3 flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium">{r.name}</div>
                          <div className="text-sm text-gray-500">Max {r.maxGuests} guests</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">{currency(r.price)}</div>
                          <div className="text-xs text-gray-500">per night</div>
                        </div>
                      </div>
                      <button
                        onClick={() => openBooking(loc, r)}
                        className="mt-2 bg-pink-600 text-white py-1 rounded-md text-sm hover:bg-pink-700"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Booking drawer/modal - simple inline panel */}
        {showBooking && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-30">
            <div className="bg-white rounded-xl w-full max-w-2xl p-6 shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-bold">Book — {selectedLocation.city} ({selectedRoom.name})</h4>
                <button onClick={() => setShowBooking(false)} className="text-gray-500">Close</button>
              </div>
              <form onSubmit={submitBooking} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm">Full name</label>
                  <input name="name" value={form.name} onChange={handleFormChange} required className="mt-1 w-full border rounded p-2" />
                </div>
                <div>
                  <label className="text-sm">Email</label>
                  <input name="email" value={form.email} onChange={handleFormChange} type="email" required className="mt-1 w-full border rounded p-2" />
                </div>
                <div>
                  <label className="text-sm">Phone</label>
                  <input name="phone" value={form.phone} onChange={handleFormChange} className="mt-1 w-full border rounded p-2" />
                </div>

                <div>
                  <label className="text-sm">Guests</label>
                  <input name="guests" value={form.guests} onChange={handleFormChange} type="number" min={1} max={10} className="mt-1 w-full border rounded p-2" />
                </div>

                <div>
                  <label className="text-sm">Check-in</label>
                  <input name="checkin" value={form.checkin} onChange={handleFormChange} type="date" required className="mt-1 w-full border rounded p-2" />
                </div>
                <div>
                  <label className="text-sm">Check-out</label>
                  <input name="checkout" value={form.checkout} onChange={handleFormChange} type="date" required className="mt-1 w-full border rounded p-2" />
                </div>

                <div className="md:col-span-2">
                  <label className="text-sm">Room</label>
                  <select name="roomId" value={form.roomId} onChange={handleFormChange} className="mt-1 w-full border rounded p-2">
                    {selectedLocation.rooms.map((r) => (
                      <option key={r.id} value={r.id}>{r.name} — {currency(r.price)} / night</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2 flex justify-end gap-3">
                  <button type="button" onClick={() => setShowBooking(false)} className="px-4 py-2 border rounded">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-pink-600 text-white rounded">Continue to Payment</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Booking summary + payment panel */}
        {bookingData && (
          <div className="mt-8 bg-white rounded-xl p-6 shadow">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold">Booking Confirmed (Pending Payment)</h3>
                <p className="text-sm text-gray-600">Booking ID: <span className="font-mono">{bookingData.id}</span></p>
                <p className="mt-2">Hi <strong>{bookingData.name}</strong>, your reservation at <strong>{bookingData.location}</strong> is almost complete.</p>
                <ul className="mt-3 text-sm text-gray-700 space-y-1">
                  <li>Room: {bookingData.room}</li>
                  <li>Check-in: {bookingData.checkin}</li>
                  <li>Check-out: {bookingData.checkout}</li>
                  <li>Nights: {bookingData.nights}</li>
                  <li>Guests: {bookingData.guests}</li>
                </ul>
              </div>

              <div className="text-right">
                <div className="text-lg font-bold">{currency(bookingData.total)}</div>
                <div className="text-xs text-gray-500">Taxes & fees may apply</div>
              </div>
            </div>

            <hr className="my-4" />

            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <h4 className="font-semibold mb-2">Pay with UPI</h4>
                <p className="text-sm text-gray-600 mb-2">Scan the QR or tap the link to open your UPI app. The UPI VPA currently used: <span className="font-mono">{UPI_VPA_PLACEHOLDER}</span>. Replace with your merchant VPA if available.</p>

                <div className="inline-block bg-white p-4 rounded-lg border">
                  <QRCodeCanvas
                    value={upiDeepLink(bookingData.total, `Booking ${bookingData.id}`)}
                    size={180}
                    level={'M'}
                    includeMargin={true}
                  />
                </div>

                <div className="mt-3">
                  <a href={upiDeepLink(bookingData.total, `Booking ${bookingData.id}`)} className="inline-block mt-2 px-4 py-2 bg-pink-600 text-white rounded">Open in UPI app</a>
                </div>

                <div className="mt-4 text-xs text-gray-500">
                  <p>If the deep-link does not work on your phone, open your UPI app and scan the QR manually or pay to VPA: <span className="font-mono">{UPI_VPA_PLACEHOLDER}</span>.</p>
                  <p className="mt-2">Need help? Call: <a className="text-pink-600 font-semibold" href={`tel:${CONTACT_NUMBER}`}>{CONTACT_NUMBER}</a></p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Important</h4>
                <ol className="text-sm list-decimal list-inside text-gray-700 space-y-2">
                  <li>We currently show a client-side mock confirmation. In production a backend would create an order ID and verify payment before confirming.</li>
                  <li>Replace <span className="font-mono">{UPI_VPA_PLACEHOLDER}</span> with your verified merchant VPA to receive payments directly.</li>
                  <li>For automated receipt & verification, integrate a server-side UPI payment gateway or a reconciliation webhook.</li>
                </ol>

                <div className="mt-4">
                  <button onClick={() => alert('This is a demo flow — integrate server-side to capture & verify payments.') } className="px-4 py-2 border rounded">Demo: I paid (mock)</button>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-sm text-gray-600">
          <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
            <div>
              <div className="font-semibold">Palm Hotels</div>
              <div className="text-xs">Locations: Manali • Jaisalmer • Jaipur</div>
            </div>
            <div className="text-right">
              <div>General contact</div>
              <a href={`tel:${CONTACT_NUMBER}`} className="font-semibold text-pink-600">{CONTACT_NUMBER}</a>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}

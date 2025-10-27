import React from 'react';

const Events = () => {
  const events = [
    {
      title: "Jesus The Saviour and Healer",
      date: "12-09-2025 to 13-09-2025",
      time: "5pm Daily",
      image: "wolomcrusade.jpg",
      description: "Venue: Reigning Christ Ministries Premises, Jattu, Edo State"
    },
    {
      title: "Jesus The Saviour and Healer",
      date: "12-09-2025 to 13-09-2025",
      time: "5pm Daily",
      image: "wolomcrusade.jpg",
      description: "Venue: Reigning Christ Ministries Premises, Jattu, Edo State"
    },
    {
      title: "Jesus The Saviour and Healer",
      date: "12-09-2025 to 13-09-2025",
      time: "5pm Daily",
      image: "wolomcrusade.jpg",
      description: "Venue: Reigning Christ Ministries Premises, Jattu, Edo State"
    }
  ];

  // 👇 Your own media grid (you can add images/videos here anytime)
  const gallery = [
    { type: "image", src: "crusade1a.jpg" },
    { type: "image", src: "crusade1b.jpg" },
    { type: "image", src: "crusade1c.jpg" },
    { type: "image", src: "crusade1d.jpg" },
    { type: "image", src: "crusade1e.jpg" },
    { type: "image", src: "crusadef.jpg" },
    { type: "image", src: "crusade1g.jpg" },
    { type: "image", src: "crusade1h.jpg" },
    { type: "image", src: "crusade1i.jpg" },
    { type: "image", src: "crusade1j.jpg" },
    { type: "image", src: "crusade1k.jpg" },
    { type: "video", src: "Vid1.mp4" },
    { type: "video", src: "Vid2.mp4" },
    { type: "video", src: "Vid3.mp4" },
    { type: "video", src: "Vid4.mp4" },
    { type: "video", src: "Vid5.mp4" },
    { type: "video", src: "Vid6.mp4" },
    { type: "video", src: "Vid7.mp4" },
    { type: "video", src: "Vid8.mp4" },
    { type: "video", src: "Vid9.mp4" },
    { type: "video", src: "Vid10.mp4" },
  ];

  return (
    <div className="min-h-screen bg-offwhite">
      <div className="container mx-auto p-4">
        {/* Events Section */}
        <h1 className="text-3xl font-bold mb-10 mt-20 text-earth">Upcoming Events 🎉</h1>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <li key={index} className="p-4 rounded-lg shadow-lg bg-offwhite-light text-black">
              <img
                src={`/${event.image}`}
                alt={event.title}
                className="w-full h-64 object-cover rounded-lg mb-2 shadow-lg"
              />
              <h2 className="text-xl font-semibold">{event.title}</h2>
              <p className="text-gray-600">{event.date} | {event.time}</p>
              <p className="mt-2">{event.description}</p>
            </li>
          ))}
        </ul>

        {/* Gallery Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-earth mb-6">Event Gallery 📸</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((item, index) => (
              <div key={index} className="rounded-lg overflow-hidden shadow-md">
                {item.type === "video" ? (
                  <video src={`/${item.src}`} controls className="w-full h-64 object-cover" />
                ) : (
                  <img src={`/${item.src}`} alt={`Gallery item ${index}`} className="w-full h-64 object-cover" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;

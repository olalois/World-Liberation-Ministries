import React, { useState } from "react";

const Events = () => {
  const [selectedMedia, setSelectedMedia] = useState(null);

  const galleries = [
    {
      title: "Jesus The Saviour & Healer Crusade",
      media: [
       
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
      ],
    },
    {
      title: "WOLOM @ CAC",
      media: [
        { type: "image", src: "atCAC1.jpeg" },
        { type: "image", src: "atCAC2.jpeg" },
        { type: "image", src: "atCAC3.jpeg" },
      ],
    },
   
  ];

  return (
    <div className="min-h-screen bg-offwhite">
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mt-20 mb-12 text-earth">
          Events & Programs 🎉
        </h1>

        {galleries.map((gallery, i) => (
          <div key={i} className="mb-16">
            <h2 className="text-2xl font-semibold text-earth mb-6">
              {gallery.title}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {gallery.media.map((item, index) => (
                <div
                  key={index}
                  className="cursor-pointer overflow-hidden rounded-lg shadow-md hover:scale-105 transition"
                  onClick={() => setSelectedMedia(item)}
                >
                  {item.type === "video" ? (
                    <video
                      src={`/${item.src}`}
                      className="w-full h-48 object-cover"
                      muted
                    />
                  ) : (
                    <img
                      src={`/${item.src}`}
                      alt=""
                      className="w-full h-48 object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div>
          <ul>
            <h2 className="text-2xl font-semibold text-earth mb-2">Wolom @ UNEMA Christian Association (UCA)</h2>
            <span className="pl-5 text-blue-700 mb-2">👇 click below to watch our progam </span>
            <li><a href="https://www.facebook.com/share/v/1D8XKmGorh/" className="font-bold "> Video 1</a></li>
            <li><a href="https://www.facebook.com/share/v/1Cpoorid85/" className="font-bold "> Video 2</a></li>
            <li><a href="https://www.facebook.com/share/v/1BkvuD3PMt/" className="font-bold "> Video 3</a></li>
            <li><a href="https://www.facebook.com/share/v/1A6Md5QRuf/" className="font-bold "> Video 4</a></li>
          </ul>
          <ul>
            <h2 className="text-2xl font-semibold text-earth mb-2">Wolom @ Church of Eternal Life INC</h2>
            <span className="pl-5 text-blue-700 mb-2">👇 click below to watch our progam </span>
            <li><a href="https://www.facebook.com/share/v/17jQJyFZT3/" className="font-bold "> Video 1</a></li>
            
          </ul>
        </div>
      </div>

      {/* Modal */}
      {selectedMedia && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedMedia(null)}
        >
          <div className="max-w-4xl w-full p-4">
            {selectedMedia.type === "video" ? (
              <video
                src={`/${selectedMedia.src}`}
                controls
                autoPlay
                className="w-full rounded-lg"
              />
            ) : (
              <img
                src={`/${selectedMedia.src}`}
                alt=""
                className="w-full rounded-lg"
              />
            )}
          </div>
        </div>
      )}
      
    </div>
  );
};

export default Events;

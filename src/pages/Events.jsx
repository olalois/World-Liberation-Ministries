import React from 'react';

const Events = () => {
    const events = [
        {
            title: "Jesus The Saviour and Healer",
            date: "12-09-2025 to 13-09-2025",
            time: "5pm Daily",
            image: "wolomcrusade.jpg",
            description: "Venue: Reigning Christ Ministries Prremises, jattu. Edo state"
        },
        {
           title: "Jesus The Saviour and Healer",
            date: "12-09-2025 to 13-09-2025",
            time: "5pm Daily",
            image: "wolomcrusade.jpg",
            description: "Venue: Reigning Christ Ministries Prremises, jattu. Edo state"
        },
        {
           title: "Jesus The Saviour and Healer",
            date: "12-09-2025 to 13-09-2025",
            time: "5pm Daily",
            image: "wolomcrusade.jpg",
            description: "Venue: Reigning Christ Ministries Prremises, jattu. Edo state"
        }
    ];

    return (
        <div className="min-h-screen bg-offwhite">
            <div className="container mx-auto p-4">
                <h1 className="text-3xl font-bold mb-10 mt-20 text-earth">Upcoming Events🎉</h1>
                <ul className="space-y-0 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {events.map((event, index) => (
                        <li key={index} className=" p-4 rounded-lg shadow-lg bg-offwhite-light text-black w-86 ">
                            <img
                                    src={`/${event.image}`}
                                    alt={event.name}
                                    className="w-86 h-64 object-cover rounded-lg mx-auto mb-2 shadow-lg"
                                />
                            <h2 className="text-xl font-semibold">{event.title}</h2>
                            <p className="text-gray-600">{event.date} | {event.time}</p>
                            <p className="mt-2">{event.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Events;
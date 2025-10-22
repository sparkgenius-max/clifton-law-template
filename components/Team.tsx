import React from 'react';

const Team: React.FC = () => {
    const teamMembers = [
        { name: "Eleanor Vance", position: "Managing Partner", img: "https://framerusercontent.com/images/dI0cuWh7b6N8F0Vv0P0dYChCg.png" },
        { name: "Marcus Thorne", position: "Senior Partner, Litigation", img: "https://framerusercontent.com/images/PlN76M8KK3J8Iwj1r4XNicuoSeE.jpg" },
        { name: "Isabelle Reed", position: "Partner, Corporate Law", img: "https://framerusercontent.com/images/epMeSwPDTkJjWDiv4bvNJfg.png" },
        { name: "Julian Croft", position: "Senior Associate", img: "https://framerusercontent.com/images/xc6RQaW8YMwoiQjv7ZOKCZp8b8.jpg" },
        { name: "Clara Bishop", position: "Associate Attorney", img: "https://framerusercontent.com/images/uss27WaFuXcw0eX1JpnuzZs.png" },
        { name: "Leo Sterling", position: "Associate Attorney", img: "https://framerusercontent.com/images/Rfi8Dzlz5SKxegez4irAvX21mk.jpg" },
    ];

  return (
    <section id="team" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">Meet Our Team</h2>
          <p className="mt-4 text-lg text-gray-400">A dedicated team of experienced legal professionals.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg">
                <img src={member.img} alt={member.name} className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                    <p className="text-amber-400 font-medium">{member.position}</p>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;

import React from 'react';

const Testimonials: React.FC = () => {
    const testimonials = [
        {
            quote: "Clifton Law provided exceptional guidance. Their professionalism and attention to detail were instrumental in resolving my case favorably. I couldn't be more grateful.",
            name: "Sarah Jenkins",
            img: "https://picsum.photos/seed/client1/100/100"
        },
        {
            quote: "The team's strategic approach to our complex corporate matter was brilliant. They are not just lawyers; they are true business partners. Highly recommended.",
            name: "Michael Chen",
            img: "https://picsum.photos/seed/client2/100/100"
        },
        {
            quote: "Navigating property law felt overwhelming until I engaged Clifton Law. Their clarity and expertise made the entire process seamless and stress-free.",
            name: "Emily Rodriguez",
            img: "https://picsum.photos/seed/client3/100/100"
        },
    ];

  return (
    <section className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-gray-400">Testimonials from those we've had the privilege to represent.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-800/50 p-8 rounded-lg shadow-lg flex flex-col items-center text-center border border-gray-700">
              <p className="text-gray-300 italic flex-grow">"{testimonial.quote}"</p>
              <div className="mt-6">
                <img src={testimonial.img} alt={testimonial.name} className="h-16 w-16 rounded-full mx-auto" />
                <p className="mt-4 text-xl font-semibold text-white">{testimonial.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

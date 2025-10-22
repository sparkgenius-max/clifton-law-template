
import React, { useState } from 'react';
import { ChevronDownIcon } from './icons';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-700">
      <button
        className="w-full flex justify-between items-center text-left py-6"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span className="text-xl font-medium text-white">{question}</span>
        <ChevronDownIcon className={`w-6 h-6 text-amber-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="pt-2 pb-6 text-gray-300">
          {answer}
        </p>
      </div>
    </div>
  );
};


const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: "What types of cases do you handle?",
            answer: "We handle a wide range of cases including corporate law, commercial litigation, property law, and asset protection. Please visit our Practice Areas section for a more detailed overview."
        },
        {
            question: "How do I schedule an initial consultation?",
            answer: "You can schedule a free initial consultation by filling out the appointment form on our website, or by calling our office directly. We look forward to speaking with you."
        },
        {
            question: "What are your fees?",
            answer: "Our fee structure varies depending on the complexity and nature of the case. We offer transparent billing and will discuss all potential costs with you during your initial consultation."
        },
        {
            question: "What should I bring to my first meeting?",
            answer: "For your first meeting, please bring any documents relevant to your case, such as contracts, correspondence, court notices, or other legal papers. A list of questions you have is also helpful."
        },
    ];

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-24 bg-gray-900/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white">Frequently Asked Questions</h2>
                    <p className="mt-4 text-lg text-gray-400">Answers to common inquiries about our services.</p>
                </div>
                <div>
                    {faqs.map((faq, index) => (
                        <FAQItem 
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === index}
                            onClick={() => handleToggle(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;

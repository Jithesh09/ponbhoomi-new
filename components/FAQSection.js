import React, { useState } from 'react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What are the available configurations at Renaatus Varam?',
      answer: 'Renaatus Varam offers 2BHK (1050-1250 sq.ft) and 3BHK (1450-1650 sq.ft) apartments, along with premium units and penthouses with custom sizes available.',
    },
    {
      question: 'Is the project CREDAI & DTCP approved?',
      answer: 'Yes, Renaatus Varam is fully CREDAI & DTCP approved, ensuring complete legal compliance and peace of mind for all buyers.',
    },
    {
      question: 'Are the homes Vastu-compliant?',
      answer: 'Absolutely! Every home at Renaatus Varam is thoughtfully designed in harmony with Vastu principles, ensuring positive energy flow and well-being for your family.',
    },
    {
      question: 'What amenities are available?',
      answer: 'The project features 40+ lifestyle amenities including a fully equipped gym, yoga deck, jogging track, banquet hall, mini theatre, sky lounge, kids play area, landscaped gardens, and much more.',
    },
    {
      question: 'What is the location advantage?',
      answer: 'Renaatus Varam offers a premium apartment for sale in Kalapatti, strategically located 10 minutes from the Coimbatore International Airport and KMCH. It is the perfect flat for sale in Coimbatore, situated just 15 minutes from major IT parks and educational institutions.',
    },
    {
      question: 'Are bank loans available?',
      answer: 'Yes, we offer bank loan support from leading banks. Our team will assist you with the loan application process and documentation.',
    },
    {
      question: 'What are the special launch benefits?',
      answer: 'Early buyers can avail attractive pricing, limited inventory in preferred blocks, pre-booking offers, and special financing options. Contact us for current offers.',
    },
    {
      question: 'When is the expected possession?',
      answer: 'Please contact our sales team for the latest construction updates and possession timeline. We provide regular progress updates to all buyers.',
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-4 lg:py-6 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-amber-50/30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Header */}
        <div className="text-center mb-4 sm:mb-5">
          <div className="inline-block">
            {/* <span className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest mb-2 block">
              FAQ
            </span> */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-brown mb-2">
              Frequently Asked Questions
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-luxury-gold to-luxury-brown mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Modern Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div
                key={index}
                className="group relative"
              >
                {/* Glassmorphism Card with Graphics */}
                <div className={`group relative overflow-hidden backdrop-blur-xl bg-gradient-to-br from-white via-amber-50/30 to-white border border-luxury-gold/20 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ${
                  isOpen ? 'border-luxury-gold/50' : ''
                }`}>
                  {/* Decorative Graphics */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-bl-full"></div>
                  <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full"></div>
                  
                  <div className="relative z-10 overflow-hidden rounded-xl">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-5 sm:px-6 py-5 sm:py-6 text-left flex items-center justify-between transition-all duration-300 hover:bg-white/30"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen 
                          ? 'bg-gradient-to-r from-luxury-gold to-luxury-brown' 
                          : 'bg-luxury-gold/20 group-hover:bg-luxury-gold/30'
                      }`}>
                        <span className={`text-sm font-bold transition-colors duration-300 ${
                          isOpen ? 'text-white' : 'brown-color'
                        }`}>
                          {index + 1}
                        </span>
                      </div>
                      <span className="text-base sm:text-lg font-semibold text-luxury-brown pr-4 leading-relaxed">
                        {faq.question}
                      </span>
                    </div>
                    <svg
                      className={`w-5 h-5 brown-color transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Answer Content */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                      <div className="pl-12 backdrop-blur-sm bg-white/40 border-l-2 border-luxury-gold/50 rounded-r-lg p-4 sm:p-5">
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                  </div>
                </div>

                {/* Decorative Border Glow */}
                <div className={`absolute inset-0 rounded-xl border-2 transition-all duration-500 pointer-events-none ${
                  isOpen 
                    ? 'border-luxury-gold/30 shadow-[0_0_20px_rgba(212,175,55,0.2)]' 
                    : 'border-transparent'
                }`}></div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;



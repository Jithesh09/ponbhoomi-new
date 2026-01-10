import React from "react";

const AboutVaramSection = () => {
  // Box component to avoid duplication
  const Box = ({ title, subtitle, graphicsClass1, graphicsClass2 }) => (
    <div className="group relative overflow-hidden bg-gradient-to-br from-white via-amber-50/30 to-white rounded-2xl p-4 sm:p-5 border border-luxury-gold/20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      {/* Decorative Graphics */}
      {graphicsClass1 && <div className={graphicsClass1}></div>}
      {graphicsClass2 && <div className={graphicsClass2}></div>}

      <div className="relative z-10">
        <div className="text-xl sm:text-2xl md:text-3xl font-bold brown-color mb-1 leading-tight">
          {title}
        </div>
        <div className="text-xs sm:text-sm text-gray-700 font-medium">
          {subtitle}
        </div>
        <div className="mt-2 h-0.5 w-10 bg-gradient-to-r from-luxury-gold to-luxury-brown rounded-full"></div>
      </div>
    </div>
  );

  // const boxes = [
  //   { title: '2BHK Lite & Grande', subtitle: '1169 & 1139 sqft', graphicsClass1: 'absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-bl-full', graphicsClass2: 'absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full' },
  //   { title: '3BHK Lite & Grande', subtitle: '1282 & 1407 sqft', graphicsClass1: 'absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-br-full', graphicsClass2: 'absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-luxury-brown/10 to-transparent rounded-tl-full' },
  //   { title: 'Duplex', subtitle: 'Customisations', graphicsClass1: 'absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-luxury-gold/10 to-transparent rounded-bl-full', graphicsClass2: 'absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full' },
  //   { title: 'RERA, DTCP & CREDAI', subtitle: 'Approved', graphicsClass1: 'absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-luxury-gold/10 to-transparent rounded-bl-full', graphicsClass2: 'absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full' },
  //   { title: '40+', subtitle: 'Amenities', graphicsClass1: 'absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-luxury-gold/10 to-transparent rounded-bl-full', graphicsClass2: 'absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full' },
  //   { title: 'Bank Loans', subtitle: 'Strategically Located', graphicsClass1: 'absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-luxury-gold/10 to-transparent rounded-bl-full', graphicsClass2: 'absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full' },
  // ];
  const boxes = [
    {
      title: "2BHK",
      subtitle: "Lite: 1169 Sqft & Grande: 1139 Sqft",
      graphicsClass1:
        "absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-bl-full",
      graphicsClass2:
        "absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full",
    },
    {
      title: "3BHK",
      subtitle: "Lite: 1282 Sqft & Grande: 1407 Sqft",
      graphicsClass1:
        "absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-br-full",
      graphicsClass2:
        "absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-luxury-brown/10 to-transparent rounded-tl-full",
    },
    {
      title: "Duplex",
      subtitle: "Customisations",
      graphicsClass1:
        "absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-luxury-gold/10 to-transparent rounded-bl-full",
      graphicsClass2:
        "absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full",
    },
    {
      title: "RERA, DTCP & CREDAI",
      subtitle: "Approved",
      graphicsClass1:
        "absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-luxury-gold/10 to-transparent rounded-bl-full",
      graphicsClass2:
        "absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full",
    },
    {
      title: "40+",
      subtitle: "Amenities",
      graphicsClass1:
        "absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-luxury-gold/10 to-transparent rounded-bl-full",
      graphicsClass2:
        "absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full",
    },
    {
      title: "Bank Loans",
      subtitle: "Easy Loan Assistance",
      graphicsClass1:
        "absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-luxury-gold/10 to-transparent rounded-bl-full",
      graphicsClass2:
        "absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full",
    },
  ];

  return (
    <section
      id="about-varam"
      className="relative py-4 lg:py-6 overflow-hidden bg-gradient-to-br from-amber-50 via-white to-gray-50"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Image and Text Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Left Side - Content */}
            <div className="space-y-4">
              <div className="inline-block">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-luxury-brown mt-1">
                  Plots in Pattabiram, Chennai GP PonBhoomi
                </h1>
                {/* <h1 className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest block">
                  Premium Apartments for Sale in Coimbatore
                </h1> */}
              </div>

              <div className="space-y-3 text-gray-700">
                <p className="text-base leading-relaxed">
                  Strategically located on the
                  <strong className="text-luxury-brown">
                    Chennai-Tiruvallur Highway (near Avadi), PonBhoomi
                  </strong>{" "}
                  offers{" "}
                  <strong className="text-luxury-brown">
                    207 premium villa plots ranging from 450 to 3,758 sq. ft
                  </strong>{" "}
                  . This well-connected residential community provides seamless
                  access to key locations in Avadi, ensuring convenience and
                  modern living. With shopping malls, movie theatres, schools,
                  and hospitals nearby, PonBhoomi is an ideal choice for
                  homeowners and investors alike.
                </p>

                {/* <p className="text-base leading-relaxed">
                  Strategically positioned just{" "}
                  <strong className="text-luxury-brown">
                    20 minutes from Coimbatore International Airport
                  </strong>{" "}
                  and major healthcare facilities, Varam offers the perfect
                  balance of connectivity and tranquility.
                </p>

                <p className="text-base leading-relaxed">
                  Every home at Varam is crafted with attention to detail,
                  ensuring Vastu compliance, premium finishes, and a lifestyle
                  enriched with 40+ world-class amenities.
                </p> */}
              </div>

              {/* Key Highlights - Mobile: Below Paragraph */}
              <div className="lg:hidden grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 pt-4">
                {boxes.map((box, index) => (
                  <Box
                    key={index}
                    title={box.title}
                    subtitle={box.subtitle}
                    graphicsClass1={box.graphicsClass1}
                    graphicsClass2={box.graphicsClass2}
                  />
                ))}
              </div>
            </div>

            {/* Right Side - Visual Element */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <video
                  className="w-full h-[350px] sm:h-[400px] object-fit"
                  src="/video/ponbhoomimp4.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  onError={(e) => {
                    e.currentTarget.src = "/video/ponbhoomimp4.mp4";
                  }}
                />
              </div>
            </div>
          </div>

          {/* Key Highlights - Desktop: Below Section */}
          <div className="hidden lg:grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 pt-6">
            {boxes.map((box, index) => (
              <Box
                key={index}
                title={box.title}
                subtitle={box.subtitle}
                graphicsClass1={box.graphicsClass1}
                graphicsClass2={box.graphicsClass2}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutVaramSection;

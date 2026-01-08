import React from 'react';

const BankAssociationsSection = () => {
  const primaryBanks = [
    { name: 'Bank of Baroda', code: 'BOB', status: 'APF Approved', logo: '/banks/bob.png' },
  ];

  const otherBanks = [
    { name: 'State Bank of India', code: 'SBI', status: 'In Process', logo: '/banks/sbi.png' },
    { name: 'HDFC Bank', code: 'HDFC', status: 'In Process', logo: '/banks/hdfc.png' },
    { name: 'AXIS Bank', code: 'AXIS', status: 'In Process', logo: '/banks/axis.png' },
    { name: 'Bank of India', code: 'BOI', status: 'In Process', logo: '/banks/boi.png' },
    { name: 'IDBI Bank', code: 'IDBI', status: 'In Process', logo: '/banks/idbi.png' },
    { name: 'LIC Housing Finance', code: 'LIC', status: 'In Process', logo: '/banks/lic.jpg' },
    { name: 'ICICI Bank', code: 'ICICI', status: 'In Process', logo: '/banks/icici.png' },
    // { name: 'Bank of Baroda', code: 'BOB', status: 'In Process', logo: '/banks/bob-1.png' },
  ];

  const associations = [
    { name: 'RERA', logo: '/associations/rera.png' },
    { name: 'CREDAI', logo: '/associations/CREDAI-Logo.jpg' },
    { name: 'Renaatus Group', logo: '/associations/renaatus-group.png' },
    { name: 'Renacon', logo: '/associations/renacon.png' },
  ];

  // For seamless looping slider, repeat logos
  const slidingLogos = [...primaryBanks, ...otherBanks, ...primaryBanks, ...otherBanks];

  return (
    <section className="relative py-4 lg:py-6 overflow-hidden bg-gradient-to-br from-amber-50 via-white to-gray-50">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-10 right-0 w-64 h-64 bg-luxury-gold/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 left-0 w-64 h-64 bg-luxury-brown/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-4 sm:mb-5">
          <div className="inline-block">
            {/* <span className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest mb-2 block">
              Financial Partnerships
            </span> */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-luxury-brown mb-1">
              Bank Tie-ups & Associations
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-luxury-gold to-luxury-brown mx-auto rounded-full" />
          </div>
        </div>

        {/* RERA / CREDAI / Group logos */}
        <div className="relative mb-5 sm:mb-6">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8">
            {associations.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/80 border border-luxury-gold/20 shadow-sm backdrop-blur"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white flex items-center justify-center border border-gray-200">
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-luxury-brown whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Bank Info */}
        <div className="relative bg-white/80 border border-luxury-gold/20 rounded-2xl p-4 sm:p-5 shadow-lg backdrop-blur">
          {/* Primary bank highlight */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 sm:mb-1">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-luxury-brown uppercase tracking-wide mb-1">
                Renaatus Varam Bank Associations
              </p>
              <p className="text-sm sm:text-base text-gray-700">
                Primary funding partner:{' '}
                <span className="font-semibold text-luxury-brown">
                  Bank of Baroda (BOB)
                </span>{' '}
                — APF already approved.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {primaryBanks.map((bank, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-luxury-gold/10 to-luxury-brown/10 border border-luxury-gold/30"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-white flex items-center justify-center border border-gray-200">
                    <img
                      src={bank.logo}
                      alt={bank.name}
                      className="max-w-full max-h-full object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="text-xs sm:text-sm text-luxury-brown">
                    <div className="font-semibold">{bank.code}</div>
                    <div className="text-[10px] sm:text-xs text-gray-600">
                      {bank.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Other banks text */}
          <p className="text-xs sm:text-sm text-gray-700 mb-3">
            Other leading banks in process:{' '}
            <span className="font-semibold text-luxury-brown">
              SBI, HDFC, AXIS, BOI, IDBI, LIC, ICICI
            </span>
            .
          </p>

          {/* Sliding bank logos */}
          <div className="relative mt-3 overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent pointer-events-none" />

            <div className="bank-slider flex items-center gap-8 sm:gap-10">
              {slidingLogos.map((bank, idx) => (
                <div
                  key={`${bank.code}-${idx}`}
                  className="flex flex-col items-center justify-center min-w-[80px] sm:min-w-[100px]"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center justify-center overflow-hidden">
                    <img
                      src={bank.logo}
                      alt={bank.name}
                      className="max-w-full max-h-full object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                  <span className="mt-1 text-[10px] sm:text-xs font-medium text-gray-700 text-center">
                    {bank.code}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BankAssociationsSection;



const GlobalRecognition = () => {
  const organizations = [
    "AERA",
    "ISATT", 
    "Routledge",
    "Elsevier",
    "Texas A&M University"
  ];

  return (
    <section className="py-16 bg-sage-dark border-y border-white/5">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-white/50 text-sm uppercase tracking-widest mb-8 font-light">
            Affiliated With Leading Organizations
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {organizations.map((org, index) => (
              <div 
                key={index}
                className="text-white/40 hover:text-lime text-lg font-medium transition-all duration-300 hover:scale-110 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {org}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalRecognition;

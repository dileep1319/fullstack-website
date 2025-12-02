const StatsSection = () => {
  const stats = [
    { label: "Publications", value: "300+" },
    { label: "Awards", value: "40+" },
    { label: "Keynotes", value: "95+" },
    { label: "Doctoral Supervisions", value: "100+" },
    { label: "Citations", value: "10,000+" },
  ];

  return (
    <section className="py-16 bg-white border-y border-sage-dark/10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center group hover:scale-105 transition-transform duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl lg:text-5xl font-bold text-sage-dark mb-2 group-hover:text-lime transition-colors">
                  {stat.value}
                </div>
                <div className="text-sm lg:text-base text-sage-dark/70 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

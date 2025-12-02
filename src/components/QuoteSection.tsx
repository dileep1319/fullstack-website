const QuoteSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="relative">
            <svg className="absolute -top-8 -left-4 w-16 h-16 text-lime/20" fill="currentColor" viewBox="0 0 32 32">
              <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14h-6c0-2.2 1.8-4 4-4V8zm16 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-2.2 1.8-4 4-4V8z" />
            </svg>
            
            <blockquote className="relative z-10">
              <p className="text-3xl lg:text-5xl font-serif italic text-foreground leading-relaxed mb-6">
                Teaching and research are stories we live by.
              </p>
              <footer className="text-lg text-muted-foreground font-light">
                — Dr. Cheryl J. Craig
              </footer>
            </blockquote>

            {/* Decorative underline */}
            <div className="mt-8 flex justify-center">
              <div className="h-1 w-24 bg-gradient-to-r from-transparent via-lime to-transparent opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;

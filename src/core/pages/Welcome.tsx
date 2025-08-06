import { Link } from "@tanstack/react-router";

function Welcome() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-orange-50">
      {/* Hero Section */}
      <header className="relative overflow-hidden w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-amber-500/5"></div>
        <div className="relative w-full max-w-none px-6 py-16">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight">
              Welcome From
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-600 font-medium">
                Bangkok Insider
              </span>
            </h1>
            <div className="w-16 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
            <p className="text-xl text-gray-600 font-light">
              Property Hub
            </p>
            <p className="text-base text-gray-500 italic">
              One Place All Solutions
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full px-6 py-12">
        <div className="w-full max-w-none">
          <div className="grid lg:grid-cols-3 gap-6 items-start w-full">
            
            {/* Main Content Article */}
            <article className="lg:col-span-2 w-full">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl shadow-orange-500/10 border border-orange-100/50 hover:shadow-3xl hover:shadow-orange-500/15 transition-all duration-700 w-full">
                <div className="space-y-6">
                  <header className="space-y-3">
                    <h2 className="text-2xl md:text-3xl font-light text-gray-800 leading-tight">
                      Who is 
                      <span className="text-orange-500 font-medium"> Bangkok Insider</span>?
                    </h2>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
                  </header>
                  
                  <div className="space-y-4 text-gray-600 leading-relaxed">
                    <p className="text-base">
                      Bangkok Insider is your go-to resource for visa application assistance, 
                      travel tips, and expat living in Thailand. We offer expert guides on Thai 
                      visas, local insights, and up-to-date information to help tourists, digital 
                      nomads, and expats navigate life in Bangkok with confidence.
                    </p>
                    
                    <p className="text-base">
                      Discover everything you need to know about moving to, living in, or 
                      visiting Bangkok — all in one place.
                    </p>
                    
                    <p className="text-base">
                      From detailed visa requirements and step-by-step application guides to 
                      tips on affordable housing, transportation, and the best local experiences, 
                      Bangkok Insider helps you make informed decisions. Our content is regularly 
                      updated by locals and expats, ensuring you get accurate and practical 
                      advice tailored to real life in Bangkok.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* CTA Aside */}
            <aside className="lg:col-span-1 w-full">
              <div className="sticky top-8 w-full">
                <Link to="/contact" className="block group w-full">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-3xl p-6 text-center text-white shadow-2xl shadow-orange-500/25 hover:shadow-3xl hover:shadow-orange-500/35 transform hover:scale-105 transition-all duration-500 w-full">
                    <div className="space-y-3">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform duration-500">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-label="Arrow right">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-medium">Get Started</h3>
                      <p className="text-orange-100 text-sm">Call To Action</p>
                      <div className="pt-1">
                        <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-sm font-medium backdrop-blur-sm">
                          Contact Us
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Navigation Section */}
      <nav className="w-full px-6 py-12" role="navigation" aria-label="Site navigation">
        <div className="text-center">
          <Link 
            to="/home" 
            className="inline-flex items-center space-x-2 px-8 py-4 bg-white border-2 border-orange-200 text-orange-600 rounded-full hover:bg-orange-50 hover:border-orange-300 hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-medium"
            aria-label="Go to home page"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-label="Home icon">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Go to Home Page</span>
          </Link>
        </div>
      </nav>

    </div>
  );
}

export default Welcome;
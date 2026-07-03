/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Star, MapPin, Phone, Facebook, ShoppingBag } from 'lucide-react';
import { menuData } from './menuData';
import { CardHoverReveal, CardHoverRevealMain, CardHoverRevealContent } from './components/CardHoverReveal';

const uberEatsLink = "https://www.ubereats.com/gb/store/the-eaten-cafe/LHr3q9qHRBmj7DRJgnbc6A?diningMode=PICKUP&rwg_token=AE37R_gRmwoyM0Ok0X5ZBSoLHsmS6knc3fDF5K3azeE4Htw0vL2Tl_4VXfbuyZ5g9W7oYATAnrskdfbNmOcX1G_pDz0Kqcezug%3D%3D";

const carouselImages = [
  "https://res.cloudinary.com/dxymukm5q/image/upload/v1783054961/APNQkAHt_R1KBrEZEXS3bFO4GMPKxxi73s2NaGfMArNvODb4W1IyPgcXJgJvQq3bmbfW6PR7mPwGjurLta6jfSXQvs56prdexV0n3w57roowuNI0URaHHGphmyB1m1RgTRVx7-CabXFcrww3024-h4032-k-no_xoxhxo.jpg",
  "https://res.cloudinary.com/dxymukm5q/image/upload/v1783054960/APNQkAFPAX0RORm-B3rGRyoy0sMSCw-WuCok7xhIgeuwPsn-o4PSB2vxgh3F0ESPQnhIUwxN73UVy3Drw2hfIRjQnEOvBONmHqAzqAoE-T_08WjKE5JHHIutv0PEtKB4xf-FPxdq4hNGZgw3468-h4624-k-no_eiitrf.jpg",
  "https://res.cloudinary.com/dxymukm5q/image/upload/v1783054956/APNQkAFR-VfU6Gy5Innd5rdm7Gy8bTNs61OTHVyDgw9C5tj3J6L1xnOinDL14lDBeOCslK3l4Y1_JQwkLvDzr64d1Y7u3JatmnoYz8vsYSghNNOCgqUaIxr6XrH6NFTzfpiEgEjFD0uwKV3l0Ir9w3000-h4000-k-no_yjwv5i.jpg"
];

const reviews = [
  {
    name: "Sarah Jenkins",
    text: "A hidden gem in Eton! The Full English breakfast was perfectly cooked, and the coffee is outstanding. Highly recommend!",
    link: "https://maps.app.goo.gl/MXjwftmr72k6Hw5i9"
  },
  {
    name: "David M.",
    text: "Best brunch spot in the Windsor area. The smashed avocado on sourdough was brilliant. We will definitely be back!",
    link: "https://maps.app.goo.gl/Xj48ENoCitEi3v4g7"
  },
  {
    name: "Elena P.",
    text: "Lovely cafe with a fantastic atmosphere. The authentic Greek gyros were delicious, and the service was top-notch.",
    link: "https://maps.app.goo.gl/SckMTa3kfgoWc8Mx5"
  },
  {
    name: "James T.",
    text: "Such a cozy place. The staff are so welcoming and the hot chocolate is to die for. 5 stars all the way!",
    link: "https://maps.app.goo.gl/9y2voJBUyZWDk5jg7"
  }
];

function AutoScrollCarousel({ children, className = "", speed = 1 }: { children: React.ReactNode, className?: string, speed?: number }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const interactTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleInteract = () => {
    setIsPaused(true);
    if (interactTimeout.current) clearTimeout(interactTimeout.current);
    interactTimeout.current = setTimeout(() => {
      setIsPaused(false);
    }, 2000);
  };

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const scroll = (time: number) => {
      const deltaTime = time - lastTime;
      lastTime = time;

      if (scrollRef.current && !isPaused) {
        scrollRef.current.scrollLeft += (speed * deltaTime) / 16;
        if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth / 2) {
          scrollRef.current.scrollLeft -= scrollRef.current.scrollWidth / 2;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (interactTimeout.current) clearTimeout(interactTimeout.current);
    };
  }, [isPaused, speed]);

  return (
    <div
      ref={scrollRef}
      className={`flex overflow-x-auto hide-scrollbar touch-pan-x cursor-grab active:cursor-grabbing ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPointerDown={handleInteract}
      onWheel={handleInteract}
      onTouchMove={handleInteract}
    >
      {children}
    </div>
  );
}

function MenuModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/80 backdrop-blur-sm">
      <div className="bg-cream w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-modal">
        <div className="flex items-center justify-between p-6 border-b border-beige shrink-0 bg-white">
          <h2 className="text-3xl font-playfair text-primary font-bold">Our Menu</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-beige/50 transition-colors">
            <X className="w-6 h-6 text-charcoal" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 md:p-8 scroll-smooth bg-cream">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {menuData.map((category, idx) => (
              <div key={idx} className="break-inside-avoid">
                <h3 className="text-2xl font-playfair text-brown font-semibold mb-3 border-b border-gold pb-2">
                  {category.category}
                </h3>
                {category.note && (
                  <p className="text-sm italic text-charcoal/80 mb-4 bg-beige/30 p-3 rounded-lg border border-beige/50">{category.note}</p>
                )}
                <ul className="space-y-5">
                  {category.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex flex-col">
                      <div className="flex justify-between items-start gap-4">
                        <span className="font-semibold text-lg leading-tight text-primary">{item.name}</span>
                        <span className="text-brown font-bold whitespace-nowrap mt-1">{item.price}</span>
                      </div>
                      {item.description && (
                        <p className="text-sm text-charcoal/70 mt-1.5 leading-snug">{item.description}</p>
                      )}
                      {item.extras && item.extras.length > 0 && (
                        <div className="text-sm text-gold font-medium mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                          {item.extras.map((extra, i) => (
                            <span key={i}>+ {extra}</span>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 bg-primary/40 backdrop-blur-lg border-b border-white/20 z-40 text-cream shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <a href="#home" className="text-2xl font-playfair font-bold text-gold flex items-center tracking-wide">
              The Eaten Cafe
            </a>
            <div className="hidden md:flex space-x-8 items-center font-medium">
              <a href="#gallery" className="hover:text-gold transition-colors">Gallery</a>
              <a href="#reviews" className="hover:text-gold transition-colors">Reviews</a>
              <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
              <button onClick={() => setIsMenuOpen(true)} className="hover:text-gold transition-colors">
                Menu
              </button>
              <a href={uberEatsLink} target="_blank" rel="noopener noreferrer" className="bg-gold text-white px-5 py-2.5 rounded-full font-bold hover:bg-white hover:text-primary transition-colors flex items-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 duration-200">
                <ShoppingBag className="w-4 h-4" /> Online Delivery
              </a>
            </div>
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileNavOpen(!isMobileNavOpen)} className="text-cream hover:text-gold p-2">
                {isMobileNavOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {isMobileNavOpen && (
          <div className="md:hidden bg-primary/60 backdrop-blur-lg border-t border-white/20 shadow-xl pb-4">
            <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
              <a href="#gallery" onClick={() => setIsMobileNavOpen(false)} className="block px-4 py-3 text-lg font-medium hover:text-gold hover:bg-white/5 rounded-lg">Gallery</a>
              <a href="#reviews" onClick={() => setIsMobileNavOpen(false)} className="block px-4 py-3 text-lg font-medium hover:text-gold hover:bg-white/5 rounded-lg">Reviews</a>
              <a href="#contact" onClick={() => setIsMobileNavOpen(false)} className="block px-4 py-3 text-lg font-medium hover:text-gold hover:bg-white/5 rounded-lg">Contact</a>
              <button onClick={() => { setIsMenuOpen(true); setIsMobileNavOpen(false); }} className="text-left block px-4 py-3 text-lg font-medium hover:text-gold hover:bg-white/5 rounded-lg w-full">
                Menu
              </button>
              <div className="pt-4 px-2">
                <a href={uberEatsLink} target="_blank" rel="noopener noreferrer" className="flex justify-center items-center gap-2 bg-gold text-white px-5 py-3.5 rounded-full font-bold text-lg w-full shadow-lg hover:bg-white hover:text-primary transition-colors">
                  <ShoppingBag className="w-5 h-5" /> Online Delivery
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="relative h-[100svh] min-h-[600px] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url('https://res.cloudinary.com/dxymukm5q/image/upload/v1783054932/APNQkAFEAmaQuTFA3p4vneW70JKve5qNodxjpgoazYZ3T-SZbEnSveSGy9dhuP4mZCi96An-Wy_2xctgzkF34rPA59f0Tniu7f3cRoQ_juz9862M_-E4LyZ3PXJaQaH-IOtuHujhKCRBw3024-h4032-k-no_r9hzuy.jpg')` }}>
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-primary/30"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-playfair font-bold text-cream mb-6 drop-shadow-xl">
            The Eaten Cafe
          </h1>
          <p className="text-lg md:text-2xl text-cream/95 font-light mb-10 max-w-2xl drop-shadow-md">
            Eton's favorite spot for fresh brunch, authentic Greek gyros, and artisan coffee.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button onClick={() => setIsMenuOpen(true)} className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-primary transition-all text-lg shadow-lg">
              View Menu
            </button>
            <a href={uberEatsLink} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-gold text-white hover:text-primary font-bold rounded-full hover:bg-cream transition-all text-lg shadow-lg flex items-center justify-center gap-2">
              <ShoppingBag className="w-5 h-5" /> Online Delivery
            </a>
          </div>
        </div>
      </section>

      {/* Gallery Carousel */}
      <section id="gallery" className="py-24 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-4">Our Atmosphere</h2>
          <p className="text-lg text-brown font-medium">Step inside and make yourself at home.</p>
        </div>
        <div className="w-full overflow-hidden flex bg-beige/30 py-10 border-y border-beige">
          <AutoScrollCarousel speed={0.5} className="gap-6 sm:gap-8 px-4 w-full">
            {[...carouselImages, ...carouselImages].map((img, i) => (
              <CardHoverReveal key={i} className="w-72 h-80 sm:w-[400px] sm:h-[450px] rounded-2xl shadow-xl flex-shrink-0 cursor-pointer">
                <CardHoverRevealMain>
                  <img 
                    src={img} alt="Cafe Atmosphere" 
                    className="w-full h-full object-cover" 
                  />
                </CardHoverRevealMain>
                <CardHoverRevealContent className="bg-primary/80 text-white rounded-2xl flex flex-col justify-end">
                  <h3 className="text-2xl font-playfair font-bold">Atmosphere</h3>
                  <p className="text-sm">Enjoy your time at The Eaten Cafe</p>
                </CardHoverRevealContent>
              </CardHoverReveal>
            ))}
          </AutoScrollCarousel>
        </div>
      </section>

      {/* Parallax Divider Section */}
      <section className="relative py-40 bg-fixed bg-cover bg-center" style={{ backgroundImage: `url('https://res.cloudinary.com/dxymukm5q/image/upload/v1783054940/APNQkAFvOxMwHG8NZGrrEGGSN_60OluyNmGKRmWl1j1Jn3MPJZGbul2ddu4MhChlG-1wJ6yEsoRzUE1xX_02BGjcAVWub4bRhSX7ehJX-ZefKJvOqS1f5g05Y5xzzLC8QRwFXgK_ET7FGAw2695-h3481-k-no_e4czy4.jpg')` }}>
        <div className="absolute inset-0 bg-charcoal/70"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-playfair text-gold mb-8 font-bold leading-tight">A Taste of Perfection</h2>
          <p className="text-xl md:text-2xl text-cream font-light leading-relaxed">
            Whether you're stopping by for your morning coffee, a hearty Full English, or our famous Greek Gyros, every meal is prepared with passion and the finest ingredients.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-4">What Our Guests Say</h2>
          <p className="text-lg text-brown font-medium">Real stories from our lovely customers in Eton.</p>
        </div>
        <div className="w-full overflow-hidden flex pb-8">
          <AutoScrollCarousel speed={0.4} className="gap-6 px-4 w-full">
            {[...reviews, ...reviews].map((review, idx) => (
              <a key={idx} href={review.link} target="_blank" rel="noopener noreferrer" className="w-80 md:w-[450px] flex-shrink-0 bg-white rounded-3xl p-8 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-beige/60 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgb(0,0,0,0.12)] transition-all cursor-pointer block">
                <div className="flex text-gold mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
                </div>
                <p className="text-charcoal text-lg sm:text-xl mb-8 italic leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-beige/50 flex items-center justify-center text-primary font-bold font-playfair text-xl">
                    {review.name.charAt(0)}
                  </div>
                  <span className="font-bold text-primary text-lg">{review.name}</span>
                </div>
              </a>
            ))}
          </AutoScrollCarousel>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-primary text-cream pt-24 pb-12 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gold/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
            <div className="md:col-span-5">
              <h3 className="text-4xl font-playfair font-bold text-gold mb-6 tracking-wide">The Eaten Cafe</h3>
              <p className="text-cream/80 mb-8 font-light max-w-sm text-lg leading-relaxed">
                Serving the Eton community with fresh, delicious food and perfectly brewed coffee every day. We can't wait to welcome you.
              </p>
              <div className="flex items-center gap-4">
                <a href="http://facebook.com/107346987833417" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-white transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div className="md:col-span-4">
              <h4 className="text-2xl font-bold font-playfair mb-8 text-beige">Get in Touch</h4>
              <ul className="space-y-6">
                <li>
                  <a href="tel:+441753864725" className="flex items-center gap-4 hover:text-gold transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-gold group-hover:text-white transition-colors shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="text-lg">+44 1753 864 725</span>
                  </a>
                </li>
                <li>
                  <a href="https://maps.google.com/?q=45+High+St,+Eton,+Windsor+SL4+6BL" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 hover:text-gold transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:text-white transition-colors">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-lg pt-1">45 High St, Eton,<br/>Windsor SL4 6BL,<br/>United Kingdom</span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="md:col-span-3">
              <h4 className="text-2xl font-bold font-playfair mb-8 text-beige">Order Online</h4>
              <p className="text-cream/80 mb-6 font-light">Craving something good? Get it delivered straight to your door.</p>
              <a href={uberEatsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-white hover:text-primary font-bold rounded-full hover:bg-white transition-colors text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 duration-200">
                <ShoppingBag className="w-6 h-6" />
                Order via Uber Eats
              </a>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-cream/60 text-sm">
            <p>&copy; {new Date().getFullYear()} The Eaten Cafe. All rights reserved.</p>
            <p>Designed with absolute care.</p>
          </div>
        </div>
      </footer>

      {isMenuOpen && <MenuModal onClose={() => setIsMenuOpen(false)} />}
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import ContactForm from '@/components/ContactFormSimple';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        ctx.fillStyle = `rgba(59, 130, 246, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
      });

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 * (1 - distance / 120)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0f1e] text-white overflow-x-hidden">
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6">
        <div className="flex flex-col">
          <div className="text-white text-xl md:text-2xl font-light tracking-[0.5em] leading-tight">
            EVOLVE
          </div>
          <div className="text-white text-[9px] md:text-[10px] font-normal tracking-[0.2em] -mt-1">
            MERCHANT SERVICES
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#solutions" className="text-sm hover:text-blue-400 transition-colors">SOLUTIONS</a>
          <a href="#products" className="text-sm hover:text-blue-400 transition-colors">PRODUCTS</a>
          <a href="#about" className="text-sm hover:text-blue-400 transition-colors">ABOUT</a>
          <a href="#login" className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2">
            LOGIN
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <button className="px-6 py-2 border-2 border-blue-500 text-blue-400 rounded hover:bg-blue-500/10 transition-all">
            GET EVOLVED
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden relative z-20 bg-[#0a0f1e]/95 backdrop-blur-lg border-b border-blue-900/30">
          <div className="px-6 py-4 flex flex-col gap-4">
            <a
              href="#solutions"
              className="text-sm hover:text-blue-400 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              SOLUTIONS
            </a>
            <a
              href="#products"
              className="text-sm hover:text-blue-400 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              PRODUCTS
            </a>
            <a
              href="#about"
              className="text-sm hover:text-blue-400 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              ABOUT
            </a>
            <a
              href="#login"
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              LOGIN
            </a>
            <button className="px-6 py-2 border-2 border-blue-500 text-blue-400 rounded hover:bg-blue-500/10 transition-all w-full">
              SCHEDULE DEMO
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative z-10 grid md:grid-cols-2 gap-12 px-6 md:px-12 py-20 md:py-32">
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-light mb-6">
            Empowering your <br />
            <span className="font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              Business
            </span>{' '}
            to WIN
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Evolve Merchant Services team will help you achieve your goals.
          </p>
          <div className="flex gap-4">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all">
              SOLUTIONS
            </button>
            <button className="px-8 py-3 border-2 border-white text-white rounded font-semibold hover:bg-white/10 transition-all">
              PRODUCTS
            </button>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-md aspect-square">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-blue-900/20 rounded-2xl backdrop-blur-sm border border-blue-500/30 p-6">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <div className="text-sm text-gray-300 tracking-wide">Payment Dashboard</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse [animation-delay:300ms]"></div>
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse [animation-delay:600ms]"></div>
                </div>
              </div>
              <div className="mb-6">
                <div className="text-sm text-gray-400 mb-2">Arena</div>
                <div className="h-40 bg-gradient-to-br from-blue-600/40 to-blue-800/40 rounded-lg relative overflow-hidden">
                  <svg className="w-full h-full" viewBox="0 0 300 160" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#1e40af" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,140 L30,120 L60,100 L90,80 L120,60 L150,70 L180,50 L210,40 L240,60 L270,45 L300,30 L300,160 L0,160 Z"
                      fill="url(#areaGradient)"
                      stroke="#3b82f6"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-950/50 p-3 rounded">
                  <div className="text-xs text-gray-400">Concessions</div>
                  <div className="text-2xl font-bold">12,877</div>
                  <div className="text-xs text-green-400">234 ↑</div>
                </div>
                <div className="bg-blue-950/50 p-3 rounded">
                  <div className="text-xs text-gray-400">Tickets</div>
                  <div className="text-2xl font-bold">356,134</div>
                  <div className="text-xs text-green-400">1,252 ↑</div>
                </div>
                <div className="bg-blue-950/50 p-3 rounded">
                  <div className="text-xs text-gray-400">Merchandise</div>
                  <div className="text-2xl font-bold">16,134</div>
                  <div className="text-xs text-green-400">63 ↑</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="relative z-10 py-12 border-y border-blue-900/30 bg-gradient-to-r from-blue-950/20 via-blue-900/10 to-blue-950/20">
        <div className="flex items-center justify-center gap-8 md:gap-16 px-6">
          <div className="flex items-center gap-2 opacity-40 hover:opacity-100 transition-all duration-300 cursor-pointer hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]">
            <svg width="40" height="48" viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M40 0L0 20V45C0 70 40 96 40 96C40 96 80 70 80 45V20L40 0Z" fill="url(#valorShield)"/>
              <path d="M40 12L12 25V45C12 62 40 80 40 80C40 80 68 62 68 45V25L40 12Z" fill="#0a0f1e"/>
              <path d="M40 24L24 32V45C24 56 40 68 40 68V24Z" fill="#0066FF"/>
              <defs>
                <linearGradient id="valorShield" x1="40" y1="0" x2="40" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00C896"/>
                  <stop offset="100%" stopColor="#0066FF"/>
                </linearGradient>
              </defs>
            </svg>
            <div>
              <div className="text-lg font-bold text-white tracking-wider">VALOR</div>
              <div className="text-[10px] text-white tracking-widest -mt-1">PAYTECH</div>
            </div>
          </div>
          <div className="opacity-40 hover:opacity-100 transition-all duration-300 cursor-pointer hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]">
            <svg width="110" height="50" viewBox="0 0 220 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="8" fill="#60a5fa"/>
              <rect x="35" y="17" width="150" height="6" fill="#3b82f6"/>
              <circle cx="200" cy="20" r="8" fill="#60a5fa"/>
              <text x="10" y="70" fill="#94a3b8" fontSize="42" fontWeight="bold" fontFamily="Arial, sans-serif">ingenico</text>
            </svg>
          </div>
          <div className="opacity-40 hover:opacity-100 transition-all duration-300 cursor-pointer hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]">
            <svg width="100" height="50" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="35" cy="50" rx="28" ry="42" fill="none" stroke="#60a5fa" strokeWidth="9" transform="rotate(-35 35 50)"/>
              <ellipse cx="48" cy="50" rx="28" ry="42" fill="none" stroke="#1e3a8a" strokeWidth="9" transform="rotate(-35 48 50)"/>
              <text x="95" y="62" fill="#94a3b8" fontSize="38" fontWeight="bold" fontFamily="Arial, sans-serif" fontStyle="italic">PAX</text>
            </svg>
          </div>
          <div className="opacity-40 hover:opacity-100 transition-all duration-300 cursor-pointer hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]">
            <svg width="90" height="50" viewBox="0 0 180 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="nmiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60a5fa"/>
                  <stop offset="100%" stopColor="#3b82f6"/>
                </linearGradient>
              </defs>
              <path d="M15 15 L35 50 L15 85 L35 85 L50 60 L65 85 L85 85 L50 15 Z" fill="url(#nmiGradient)"/>
              <circle cx="75" cy="25" r="8" fill="#60a5fa"/>
              <circle cx="70" cy="70" r="8" fill="#3b82f6"/>
              <text x="95" y="62" fill="#94a3b8" fontSize="38" fontWeight="bold" fontFamily="Arial, sans-serif">nmi</text>
            </svg>
          </div>
          <div className="opacity-40 hover:opacity-100 transition-all duration-300 cursor-pointer hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]">
            <svg width="110" height="50" viewBox="0 0 220 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="redfinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ef4444"/>
                  <stop offset="50%" stopColor="#dc2626"/>
                  <stop offset="100%" stopColor="#991b1b"/>
                </linearGradient>
              </defs>
              <path d="M50 15 L30 30 L30 70 L50 70 L50 50 L70 50 L70 70 L90 70 L90 30 Z" fill="url(#redfinGradient)"/>
              <circle cx="60" cy="38" r="5" fill="#0a0f1e"/>
              <text x="105" y="62" fill="#94a3b8" fontSize="38" fontWeight="bold" fontFamily="Arial, sans-serif">REDFIN</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="relative z-10 px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-sm text-blue-400 mb-4 uppercase tracking-wider">Solutions</div>
          <h2 className="text-4xl md:text-5xl font-light mb-16">
            End-to-End Processing Solutions That Work as Hard as You Do
          </h2>
          <p className="text-xl text-gray-300 mb-16">
            From the terminal on your sales counter to the cloud, Evolve Merchant Services delivers solutions that supercharge your business.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-blue-950/50 to-blue-900/30 p-8 rounded-xl border border-blue-800/30 hover:border-blue-600/50 transition-all">
              <h3 className="text-2xl font-bold mb-4">Low-Risk Processing</h3>
              <p className="text-gray-300 mb-6">
                Our low risk processing is ideal for conventional, compliant businesses in industries like retail, professional services, and hospitality. Fast approvals, transparent pricing, and seamless integrations make it easy to get started.
              </p>
              <button className="text-blue-400 hover:text-blue-300 flex items-center gap-2">
                Low-Risk Solutions →
              </button>
            </div>
            <div className="bg-gradient-to-br from-blue-950/50 to-blue-900/30 p-8 rounded-xl border border-blue-800/30 hover:border-blue-600/50 transition-all">
              <h3 className="text-2xl font-bold mb-4">High-Risk Processing</h3>
              <p className="text-gray-300 mb-6">
                From nutraceuticals to firearms, and more, Evolve specializes in high-risk verticals. We leverage strong bank relationships, fraud tools, and custom underwriting to help you get approved and stay processing.
              </p>
              <button className="text-blue-400 hover:text-blue-300 flex items-center gap-2">
                High-Risk Solutions →
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-950/30 to-blue-900/20 p-6 rounded-xl border border-blue-800/20">
              <h4 className="text-lg font-bold mb-3">Pass-It Processing</h4>
              <p className="text-sm text-gray-400 mb-4">
                Innovative pricing models designed to eliminate processing fees by transparently and compliantly passing the cost to consumers.
              </p>
              <button className="text-sm text-blue-400 hover:text-blue-300">Visit Solution →</button>
            </div>
            <div className="bg-gradient-to-br from-blue-950/30 to-blue-900/20 p-6 rounded-xl border border-blue-800/20">
              <h4 className="text-lg font-bold mb-3">Keep-It Processing</h4>
              <p className="text-sm text-gray-400 mb-4">
                Traditional processing rates, cost optimization, and flexible pricing options to meet your unique business needs.
              </p>
              <button className="text-sm text-blue-400 hover:text-blue-300">Visit Solution →</button>
            </div>
            <div className="bg-gradient-to-br from-blue-950/30 to-blue-900/20 p-6 rounded-xl border border-blue-800/20">
              <h4 className="text-lg font-bold mb-3">ACH Processing</h4>
              <p className="text-sm text-gray-400 mb-4">
                Secure bank-to-bank payments for recurring billing or large transactions—fast, reliable, and cost-effective.
              </p>
              <button className="text-sm text-blue-400 hover:text-blue-300">Visit Solution →</button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16 text-center">
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent mb-2">
                175B
              </div>
              <div className="text-sm text-gray-400">Daily U.S. Card Transactions</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent mb-2">
                $10T
              </div>
              <div className="text-sm text-gray-400">Daily U.S. Card Volume</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent mb-2">
                $948K
              </div>
              <div className="text-sm text-gray-400">Daily Merchant Savings</div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="relative z-10 px-6 md:px-12 py-20 md:py-32 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-sm text-blue-400 mb-4 uppercase tracking-wider">Products</div>
          <h2 className="text-4xl md:text-5xl font-light mb-16">
            Payments, Anywhere You Do Business
          </h2>
          <p className="text-xl text-gray-300 mb-16">
            From mobile readers to full-featured POS systems, Evolve gives you the tools to accept payments your way—securely, easily, and affordably.
          </p>

          {/* EvolvePayments */}
          <div className="grid md:grid-cols-2 gap-12 mb-32 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-blue-400/20 rounded-3xl blur-xl" />
              <div className="relative bg-gradient-to-br from-blue-950/80 to-blue-900/60 p-8 rounded-2xl border border-blue-700/30">
                <div className="aspect-[4/3] bg-gradient-to-br from-blue-800/40 to-blue-950/60 rounded-xl flex items-center justify-center">
                  <div className="text-6xl">📱</div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4">EvolvePayments</h3>
              <p className="text-gray-300 mb-6">
                Accept payments on your phone, tablet, or computer.
              </p>
              <button className="px-6 py-2 border-2 border-blue-500 text-blue-400 rounded hover:bg-blue-500/10 transition-all">
                EXPLORE OPTIONS
              </button>
            </div>
          </div>

          {/* EvolveTerminal */}
          <div className="grid md:grid-cols-2 gap-12 mb-32 items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-3xl font-bold mb-4">EvolveTerminal</h3>
              <p className="text-gray-300 mb-6">
                The all-in-one credit card device that fits in the palm of your hand.
              </p>
              <button className="px-6 py-2 border-2 border-blue-500 text-blue-400 rounded hover:bg-blue-500/10 transition-all">
                EXPLORE OPTIONS
              </button>
            </div>
            <div className="order-1 md:order-2 relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 to-blue-600/20 rounded-3xl blur-xl" />
              <div className="relative bg-gradient-to-br from-blue-950/80 to-blue-900/60 p-8 rounded-2xl border border-blue-700/30">
                <div className="aspect-[4/3] bg-gradient-to-br from-blue-800/40 to-blue-950/60 rounded-xl flex items-center justify-center">
                  <div className="text-6xl">💳</div>
                </div>
              </div>
            </div>
          </div>

          {/* EvolveRegister */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-blue-400/20 rounded-3xl blur-xl" />
              <div className="relative bg-gradient-to-br from-blue-950/80 to-blue-900/60 p-8 rounded-2xl border border-blue-700/30">
                <div className="aspect-[4/3] bg-gradient-to-br from-blue-800/40 to-blue-950/60 rounded-xl flex items-center justify-center">
                  <div className="text-6xl">🖥️</div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4">EvolveRegister</h3>
              <p className="text-gray-300 mb-6">
                Easy-to-use POS systems packed with features and tailored to your needs.
              </p>
              <button className="px-6 py-2 border-2 border-blue-500 text-blue-400 rounded hover:bg-blue-500/10 transition-all">
                EXPLORE OPTIONS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="relative z-10 px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light mb-8">
              Let's Build Something Better
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              Whether you're looking to cut costs, boost efficiency, or elevate your customer experience, Evolve Merchant Services is ready to help.
            </p>
            <p className="text-lg text-gray-400">
              Our team specializes in building flexible payment solutions tailored to your business goals. Let's connect and create something that works for you.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-blue-900/30 px-6 md:px-12 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex flex-col opacity-60">
              <div className="text-white text-sm font-light tracking-[0.4em] leading-tight">
                EVOLVE
              </div>
              <div className="text-white text-[8px] font-normal tracking-[0.15em] -mt-0.5">
                MERCHANT SERVICES
              </div>
            </div>
            <span className="text-sm text-gray-500">©copyright 2025, Evolve Merchant Services</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
            </a>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

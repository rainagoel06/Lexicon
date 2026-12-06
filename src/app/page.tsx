"use client";

import * as React from "react";
import Link from "next/link";
import {
  Globe,
  Sparkles,
  ShieldCheck,
  Zap,
  Smartphone,
  Heart,
  ArrowRight,
  Users,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import { AuthModal } from "@/components/auth/auth-modal";

export default function LingoLandingPage() {
  const user = useAuthStore((s) => s.user);
  const [authModalOpen, setAuthModalOpen] = React.useState(false);
  const [authDefaultTab, setAuthDefaultTab] = React.useState<"login" | "signup">("signup");

  function openAuth(tab: "login" | "signup" = "signup") {
    setAuthDefaultTab(tab);
    setAuthModalOpen(true);
  }

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#251F1A] font-sans antialiased selection:bg-[#EBE3D5] selection:text-[#251F1A]">
      {/* ========================================================================= */}
      {/* 1. HEADER & NAVIGATION                                                    */}
      {/* ========================================================================= */}
      <header className="w-full border-b border-[#EADFCF]/40 bg-[#F7F3EC]/90 backdrop-blur-md sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="size-8 rounded-full border border-[#251F1A]/80 flex items-center justify-center p-1 bg-[#F7F3EC] group-hover:scale-105 transition-transform">
              <Globe className="size-4 text-[#251F1A]" />
            </div>
            <span className="font-serif-custom text-2xl font-bold tracking-tight text-[#251F1A]">
              Lingo
            </span>
          </Link>

          {/* Centered Navigation Links */}
          <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-[#52483E]">
            <a
              href="#home"
              className="text-[#251F1A] font-semibold relative py-1 after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-5 after:h-[2px] after:bg-[#251F1A] after:rounded-full"
            >
              Home
            </a>
            <a
              href="#features"
              className="hover:text-[#251F1A] transition-colors py-1"
            >
              Features
            </a>
            <a
              href="#about"
              className="hover:text-[#251F1A] transition-colors py-1"
            >
              About
            </a>
          </nav>

          {/* Right Action Button */}
          <div className="flex items-center gap-3">
            {user ? (
              <Link
                href="/analyzer"
                className="bg-[#251F1A] text-[#F9F6F0] px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#3D332B] shadow-sm hover:shadow-md transition-all flex items-center gap-1.5"
              >
                <span>Workspace</span>
                <ArrowRight className="size-4" />
              </Link>
            ) : (
              <button
                onClick={() => openAuth("signup")}
                className="bg-[#251F1A] text-[#F9F6F0] px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#3D332B] shadow-sm hover:shadow-md transition-all flex items-center gap-1.5"
              >
                <span>Get Started</span>
                <ArrowRight className="size-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. HERO SECTION                                                           */}
      {/* ========================================================================= */}
      <section id="home" className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 bg-[#EBE3D5]/80 text-[#6B5D50] border border-[#DFCFC0] px-3.5 py-1 rounded-full text-xs font-medium shadow-xs">
                <Sparkles className="size-3 text-[#A86B52]" />
                <span>AI-Powered Translation</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif-custom text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.12] font-semibold text-[#251F1A] tracking-tight">
                Break language <br />
                barriers with <em className="italic font-normal">Lingo.</em>
              </h1>

              {/* Paragraph */}
              <p className="text-[#60554A] text-base md:text-lg leading-relaxed max-w-lg font-sans">
                Translate, communicate and connect — effortlessly. Powered by advanced AI, Lingo helps you understand the world, one language at a time.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => openAuth("signup")}
                  className="bg-[#251F1A] text-[#F9F6F0] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#3B322A] shadow-md hover:shadow-lg flex items-center gap-2 transition-all hover:-translate-y-0.5"
                >
                  <span>Get Started</span>
                  <ArrowRight className="size-4" />
                </button>
                <a
                  href="#features"
                  className="bg-transparent text-[#383028] border border-[#D8CCBA] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#EBE3D5]/50 transition-all flex items-center gap-2"
                >
                  Explore Features
                </a>
              </div>

              {/* Trusted Users Row */}
              <div className="pt-4 flex items-center gap-3">
                <div className="flex -space-x-2.5 overflow-hidden">
                  <img
                    className="inline-block size-8 rounded-full ring-2 ring-[#F7F3EC] object-cover"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                    alt="User"
                  />
                  <img
                    className="inline-block size-8 rounded-full ring-2 ring-[#F7F3EC] object-cover"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                    alt="User"
                  />
                  <img
                    className="inline-block size-8 rounded-full ring-2 ring-[#F7F3EC] object-cover"
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                    alt="User"
                  />
                </div>
                <span className="text-xs md:text-sm text-[#73675B] font-medium">
                  Trusted by 100K+ users worldwide
                </span>
              </div>
            </div>

            {/* Right Visual Stage Column */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              
              {/* Handwritten Note Top-Right */}
              <div className="absolute -top-6 right-2 sm:right-6 z-20 pointer-events-none select-none">
                <div className="font-handwritten text-[#8C644E] text-2xl sm:text-3xl rotate-[-5deg] tracking-wide font-bold">
                  Different languages. <br />
                  <span className="relative inline-block">
                    Same world.
                    <svg
                      className="absolute -bottom-1.5 left-0 w-full h-3 text-[#A86B52]/70"
                      viewBox="0 0 100 20"
                      preserveAspectRatio="none"
                      fill="none"
                    >
                      <path
                        d="M 2 12 Q 35 2, 98 14 M 6 16 Q 45 6, 92 18"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Arch Stage Wrapper */}
              <div className="relative w-full max-w-[460px] aspect-square rounded-t-[200px] rounded-b-[40px] bg-gradient-to-b from-[#EBE2D4]/70 via-[#F2EAE0]/50 to-transparent p-4 border border-[#E6DCB9]/50 shadow-inner flex items-center justify-center">
                
                {/* 3D Globe Render Image */}
                <div className="relative w-full h-full rounded-t-[180px] rounded-b-[32px] overflow-hidden flex items-center justify-center">
                  <img
                    src="/images/lingo_hero_globe.jpg"
                    alt="Lingo Globe 3D Visual"
                    className="w-full h-full object-cover object-center transform hover:scale-[1.02] transition-transform duration-700"
                  />
                </div>

                {/* Floating Language Speech Bubbles */}
                <div className="absolute top-10 right-4 sm:right-8 bg-white/95 backdrop-blur-sm text-[#251F1A] border border-[#EADECB] px-4 py-1.5 rounded-full text-xs font-semibold shadow-md animate-float z-10 flex items-center gap-1">
                  <span>Hello</span>
                </div>

                <div className="absolute top-20 left-4 sm:left-6 bg-[#EFE5D9]/95 backdrop-blur-sm text-[#524436] border border-[#E0D2C0] px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm animate-float-delayed z-10">
                  <span>Hola</span>
                </div>

                <div className="absolute top-1/2 -right-2 sm:right-2 -translate-y-1/2 bg-white/95 backdrop-blur-sm text-[#251F1A] border border-[#EADECB] px-4 py-1.5 rounded-full text-xs font-semibold shadow-md animate-float z-10">
                  <span>Bonjour</span>
                </div>

                <div className="absolute bottom-20 left-6 sm:left-10 bg-white/95 backdrop-blur-sm text-[#251F1A] border border-[#EADECB] px-4 py-1.5 rounded-full text-xs font-semibold shadow-md animate-float-delayed z-10">
                  <span>こんにちは</span>
                </div>

                <div className="absolute bottom-12 right-10 sm:right-14 bg-[#ECE2D3]/95 backdrop-blur-sm text-[#473B2F] border border-[#DFCEBD] px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm animate-float z-10">
                  <span>مرحبا</span>
                </div>

                {/* Delicate Botanical Leaf Branch Accent */}
                <div className="absolute -bottom-2 left-6 z-10 text-[#736152] pointer-events-none opacity-85">
                  <svg className="w-12 h-16" viewBox="0 0 50 70" fill="none">
                    <path
                      d="M25 65 C25 45, 10 30, 8 15 C14 16, 20 22, 25 35 C28 20, 38 10, 44 8 C42 18, 32 28, 25 45 M25 45 C22 52, 25 65, 25 65"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path d="M12 28 C8 20, 4 18, 2 20 C4 24, 8 26, 15 29" fill="currentColor" opacity="0.6" />
                    <path d="M38 22 C44 16, 48 16, 48 19 C45 22, 40 24, 32 26" fill="currentColor" opacity="0.6" />
                  </svg>
                </div>

                <div className="absolute top-16 left-28 text-[#A86B52] animate-pulse">
                  <Sparkles className="size-5" />
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. FEATURES SECTION                                                       */}
      {/* ========================================================================= */}
      <section id="features" className="py-20 md:py-28 bg-[#F4EFE6]/70 border-t border-[#EAE0D0]/60">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Heading & Paragraph */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#9C8A79]">
                <span>FEATURES</span>
                <span className="w-8 h-[1px] bg-[#9C8A79]/60"></span>
              </div>

              <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.18] font-semibold text-[#251F1A] tracking-tight">
                Everything you need <br />
                to <em className="italic font-normal">translate.</em>
              </h2>

              <p className="text-[#665B50] text-sm md:text-base leading-relaxed max-w-md font-sans">
                Powerful features designed to make language simple, fast and accessible for everyone.
              </p>

              <div className="pt-2">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 border border-[#D6C7B2] bg-white/70 hover:bg-white text-[#383028] px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-xs hover:shadow-sm"
                >
                  <span>Learn more</span>
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>

            {/* Right Column: 6 Feature Cards Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              
              <div className="bg-[#FDFBF7] border border-[#EAE1D3] p-6 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)] transition-all flex flex-col justify-between space-y-4">
                <div className="size-10 rounded-full bg-[#F3EBDD] text-[#8C5D47] flex items-center justify-center p-2.5">
                  <Sparkles className="size-5" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-base text-[#251F1A] mb-1">
                    AI-Powered Translation
                  </h3>
                  <p className="text-xs md:text-sm text-[#73675B] leading-relaxed">
                    Get accurate and natural translations with advanced AI models.
                  </p>
                </div>
              </div>

              <div className="bg-[#FDFBF7] border border-[#EAE1D3] p-6 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)] transition-all flex flex-col justify-between space-y-4">
                <div className="size-10 rounded-full bg-[#F3EBDD] text-[#8C5D47] flex items-center justify-center p-2.5">
                  <Globe className="size-5" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-base text-[#251F1A] mb-1">
                    Auto Language Detection
                  </h3>
                  <p className="text-xs md:text-sm text-[#73675B] leading-relaxed">
                    Instantly detects the source language for a seamless experience.
                  </p>
                </div>
              </div>

              <div className="bg-[#FDFBF7] border border-[#EAE1D3] p-6 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)] transition-all flex flex-col justify-between space-y-4">
                <div className="size-10 rounded-full bg-[#F3EBDD] text-[#8C5D47] flex items-center justify-center p-2.5">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-base text-[#251F1A] mb-1">
                    Wide Language Support
                  </h3>
                  <p className="text-xs md:text-sm text-[#73675B] leading-relaxed">
                    Translate between 100+ languages across the globe.
                  </p>
                </div>
              </div>

              <div className="bg-[#FDFBF7] border border-[#EAE1D3] p-6 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)] transition-all flex flex-col justify-between space-y-4">
                <div className="size-10 rounded-full bg-[#F3EBDD] text-[#8C5D47] flex items-center justify-center p-2.5">
                  <Zap className="size-5" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-base text-[#251F1A] mb-1">
                    Fast &amp; Reliable
                  </h3>
                  <p className="text-xs md:text-sm text-[#73675B] leading-relaxed">
                    Get results in seconds, with high accuracy and security.
                  </p>
                </div>
              </div>

              <div className="bg-[#FDFBF7] border border-[#EAE1D3] p-6 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)] transition-all flex flex-col justify-between space-y-4">
                <div className="size-10 rounded-full bg-[#F3EBDD] text-[#8C5D47] flex items-center justify-center p-2.5">
                  <Smartphone className="size-5" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-base text-[#251F1A] mb-1">
                    Any Device, Anywhere
                  </h3>
                  <p className="text-xs md:text-sm text-[#73675B] leading-relaxed">
                    Use Lingo on web, mobile or any device, anytime.
                  </p>
                </div>
              </div>

              <div className="bg-[#FDFBF7] border border-[#EAE1D3] p-6 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)] transition-all flex flex-col justify-between space-y-4">
                <div className="size-10 rounded-full bg-[#F3EBDD] text-[#8C5D47] flex items-center justify-center p-2.5">
                  <Heart className="size-5" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-base text-[#251F1A] mb-1">
                    Simple &amp; Beautiful
                  </h3>
                  <p className="text-xs md:text-sm text-[#73675B] leading-relaxed">
                    A clean, minimal interface for a smoother experience.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. ABOUT SECTION (ABSTRACT GLOBE VISUAL REPLACING BOOKS)                 */}
      {/* ========================================================================= */}
      <section id="about" className="py-20 md:py-28 bg-[#F7F3EC] border-t border-[#EAE0D0]/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Visual Column */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-t-[180px] rounded-b-[36px] bg-gradient-to-b from-[#EBE2D4]/70 via-[#F2EAE0]/40 to-transparent p-4 border border-[#E6DCC9] shadow-inner flex items-center justify-center overflow-hidden">
                <img
                  src="/images/lingo_about_abstract.jpg"
                  alt="Minimal Abstract Language Globe"
                  className="w-full h-full object-cover rounded-t-[160px] rounded-b-[28px] transform hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </div>

            {/* Right Content Column */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                <div className="md:col-span-7 space-y-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#9C8A79]">
                    <span>ABOUT LINGO</span>
                    <span className="w-8 h-[1px] bg-[#9C8A79]/60"></span>
                  </div>

                  <h2 className="font-serif-custom text-3xl sm:text-4xl leading-[1.2] font-semibold text-[#251F1A] tracking-tight">
                    More than just a translator.
                  </h2>

                  <p className="text-[#665B50] text-sm md:text-base leading-relaxed font-sans">
                    Lingo was built with a simple belief — that language should never be a barrier. We use cutting-edge AI to help people from different cultures, backgrounds and places understand each other better.
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => openAuth("signup")}
                      className="bg-[#251F1A] text-[#F9F6F0] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#3B322A] shadow-md hover:shadow-lg inline-flex items-center gap-2 transition-all hover:-translate-y-0.5"
                    >
                      <span>Our Mission</span>
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                </div>

                <div className="md:col-span-5 flex flex-col justify-center space-y-6 pt-6 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-[#E6DCC9]">
                  
                  <div className="flex items-center gap-4">
                    <div className="size-11 rounded-full bg-[#F1E7D8] text-[#8C5D47] flex items-center justify-center shrink-0">
                      <Users className="size-5" />
                    </div>
                    <div>
                      <div className="font-sans font-bold text-2xl md:text-3xl text-[#251F1A] leading-none">
                        100K+
                      </div>
                      <div className="text-xs md:text-sm text-[#73675B] font-medium mt-1">
                        Happy Users
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="size-11 rounded-full bg-[#F1E7D8] text-[#8C5D47] flex items-center justify-center shrink-0">
                      <Globe className="size-5" />
                    </div>
                    <div>
                      <div className="font-sans font-bold text-2xl md:text-3xl text-[#251F1A] leading-none">
                        100+
                      </div>
                      <div className="text-xs md:text-sm text-[#73675B] font-medium mt-1">
                        Languages Supported
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="size-11 rounded-full bg-[#F1E7D8] text-[#8C5D47] flex items-center justify-center shrink-0">
                      <Sparkles className="size-5" />
                    </div>
                    <div>
                      <div className="font-sans font-bold text-2xl md:text-3xl text-[#251F1A] leading-none">
                        99%
                      </div>
                      <div className="text-xs md:text-sm text-[#73675B] font-medium mt-1">
                        Translation Accuracy
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. FOOTER                                                                 */}
      {/* ========================================================================= */}
      <footer className="border-t border-[#E6DCC9] bg-[#F4EFE6] py-12 text-[#60554A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-full border border-[#251F1A]/80 flex items-center justify-center p-1 bg-[#F7F3EC]">
              <Globe className="size-3.5 text-[#251F1A]" />
            </div>
            <span className="font-serif-custom text-xl font-bold tracking-tight text-[#251F1A]">
              Lingo
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#73675B]">
            <a href="#home" className="hover:text-[#251F1A] transition-colors">Home</a>
            <a href="#features" className="hover:text-[#251F1A] transition-colors">Features</a>
            <a href="#about" className="hover:text-[#251F1A] transition-colors">About</a>
            <Link href="/analyzer" className="hover:text-[#251F1A] transition-colors">Analyzer Workspace</Link>
          </div>

          <p className="text-xs text-[#9C8A79]">
            &copy; {new Date().getFullYear()} Lingo Inc. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Auth Modal for 1-click Sign up / Log in */}
      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        defaultTab={authDefaultTab}
      />
    </div>
  );
}

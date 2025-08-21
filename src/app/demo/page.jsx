"use client"
import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

const RestaurantDemo = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Reset any global styles and ensure clean state
        document.body.style.overflow = 'hidden'; // Prevent scrolling on main body
        setIsLoaded(true);
        
        // Cleanup function
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    return (
        <>
            <Head>
                <title>Lumière Restaurant - Fine Dining Experience</title>
                <meta name="description" content="Experience culinary excellence at Lumière Restaurant" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>

            {/* Global CSS Reset and Styles */}
            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');

                .demo-container * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                .demo-container {
                    font-family: 'Inter', sans-serif !important;
                    scroll-behavior: smooth;
                    overflow-x: hidden;
                    position: relative;
                    width: 100%;
                    height: 100%;
                }

                .demo-container h1, 
                .demo-container h2, 
                .demo-container h3, 
                .demo-container h4, 
                .demo-container h5, 
                .demo-container h6 {
                    font-family: 'Playfair Display', serif !important;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fadeInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes fadeInRight {
                    from {
                        opacity: 0;
                        transform: translateX(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }

                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }

                .demo-container .animate-fadeInUp {
                    animation: fadeInUp 0.8s ease-out forwards;
                }

                .demo-container .animate-fadeInLeft {
                    animation: fadeInLeft 0.8s ease-out forwards;
                }

                .demo-container .animate-fadeInRight {
                    animation: fadeInRight 0.8s ease-out forwards;
                }

                .demo-container .animate-float {
                    animation: float 3s ease-in-out infinite;
                }

                .demo-container .animate-pulse {
                    animation: pulse 2s ease-in-out infinite;
                }

                .demo-container .glass {
                    background: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }

                .demo-container .gradient-gold {
                    background: linear-gradient(135deg, #d4af37 0%, #f7e98e 100%);
                }

                .demo-container .gradient-dark {
                    background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
                }

                .demo-container .text-gradient {
                    background: linear-gradient(135deg, #d4af37 0%, #f7e98e 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .demo-container .hover-scale {
                    transition: transform 0.3s ease;
                }

                .demo-container .hover-scale:hover {
                    transform: scale(1.05);
                }

                .demo-container .hover-glow:hover {
                    box-shadow: 0 0 30px rgba(212, 175, 55, 0.3);
                }

                .demo-container::-webkit-scrollbar {
                    width: 8px;
                }

                .demo-container::-webkit-scrollbar-track {
                    background: #1a1a1a;
                }

                .demo-container::-webkit-scrollbar-thumb {
                    background: #d4af37;
                    border-radius: 4px;
                }

                .demo-container::-webkit-scrollbar-thumb:hover {
                    background: #f7e98e;
                }
            `}</style>

            <div className="demo-container" style={{
                minHeight: '100vh',
                background: '#0a0a0a',
                color: 'white',
                overflow: 'auto',
                position: 'relative',
                isolation: 'isolate'
            }}>
                {/* Loading Animation */}
                {!isLoaded && (
                    <div style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: '#0a0a0a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 9999
                    }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            border: '3px solid rgba(212, 175, 55, 0.3)',
                            borderTop: '3px solid #d4af37',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite'
                        }}></div>
                    </div>
                )}

                <Header />
                <Hero />
                <About />
                <Menu />
                <Gallery />
                <Reservation />
                <Footer />
            </div>
        </>
    );
};

export default RestaurantDemo; 
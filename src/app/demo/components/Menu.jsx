"use client"
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState('appetizers');
    const [isVisible, setIsVisible] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (menuRef.current) {
            observer.observe(menuRef.current);
        }

        return () => {
            if (menuRef.current) {
                observer.unobserve(menuRef.current);
            }
        };
    }, []);

    const categories = [
        { id: 'appetizers', name: 'Appetizers', icon: '🥗' },
        { id: 'mains', name: 'Main Course', icon: '🥩' },
        { id: 'desserts', name: 'Desserts', icon: '🍰' },
        { id: 'beverages', name: 'Beverages', icon: '🍷' }
    ];

    const menuItems = {
        appetizers: [
            {
                name: "Truffle Risotto",
                description: "Creamy arborio rice with black truffle shavings and aged parmesan",
                price: "$32",
                image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                featured: true
            },
            {
                name: "Pan-Seared Foie Gras",
                description: "With fig compote and toasted brioche",
                price: "$45",
                image: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80"
            },
            {
                name: "Oysters Rockefeller",
                description: "Fresh Blue Point oysters with spinach, herbs, and hollandaise",
                price: "$28",
                image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            }
        ],
        mains: [
            {
                name: "Wagyu Beef Tenderloin",
                description: "A5 grade Japanese Wagyu with seasonal vegetables and red wine reduction",
                price: "$125",
                image: "https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                featured: true
            },
            {
                name: "Atlantic Lobster Thermidor",
                description: "Maine lobster with brandy cream sauce and gruyère cheese",
                price: "$89",
                image: "https://images.unsplash.com/photo-1519858067153-e8c1b3e33f61?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                name: "Duck Confit",
                description: "Slow-cooked duck leg with cherry gastrique and potato mille-feuille",
                price: "$58",
                image: "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            }
        ],
        desserts: [
            {
                name: "Chocolate Soufflé",
                description: "Dark chocolate soufflé with vanilla bean ice cream",
                price: "$24",
                image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                featured: true
            },
            {
                name: "Crème Brûlée",
                description: "Classic vanilla custard with caramelized sugar and fresh berries",
                price: "$18",
                image: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                name: "Tarte Tatin",
                description: "Upside-down apple tart with Calvados ice cream",
                price: "$22",
                image: "https://images.unsplash.com/photo-1464347744102-11db6282c22c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            }
        ],
        beverages: [
            {
                name: "Dom Pérignon 2012",
                description: "Vintage champagne with notes of white flowers and citrus",
                price: "$450",
                image: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                featured: true
            },
            {
                name: "Château Margaux 2015",
                description: "Bordeaux red wine with complex tannins and elegant finish",
                price: "$850",
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                name: "Hennessy Paradis",
                description: "Rare cognac blend aged up to 130 years",
                price: "$350",
                image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            }
        ]
    };

    return (
        <section id="menu" ref={menuRef} style={{
            padding: '120px 0',
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Pattern */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: '0.03',
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '60px 60px'
            }}></div>

            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px'
            }}>
                {/* Header */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '80px',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
                    transition: 'all 1s ease-out'
                }}>
                    <div style={{
                        fontSize: '16px',
                        color: '#d4af37',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        marginBottom: '20px',
                        fontWeight: '500'
                    }}>
                        Culinary Masterpieces
                    </div>
                    <h2 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: '700',
                        marginBottom: '20px',
                        background: 'linear-gradient(135deg, #ffffff 0%, #d4af37 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        Our Exquisite Menu
                    </h2>
                    <p style={{
                        fontSize: '18px',
                        color: 'rgba(255, 255, 255, 0.7)',
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}>
                        Each dish is a work of art, crafted with passion and the finest ingredients
                    </p>
                </div>

                {/* Category Tabs */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '20px',
                    marginBottom: '60px',
                    flexWrap: 'wrap',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                    transition: 'all 1s ease-out 0.3s'
                }}>
                    {categories.map((category, index) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            style={{
                                background: activeCategory === category.id 
                                    ? 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)' 
                                    : 'rgba(255, 255, 255, 0.05)',
                                color: activeCategory === category.id ? '#0a0a0a' : 'white',
                                border: activeCategory === category.id ? 'none' : '1px solid rgba(212, 175, 55, 0.3)',
                                padding: '15px 30px',
                                borderRadius: '50px',
                                fontSize: '16px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                backdropFilter: 'blur(10px)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                            }}
                            onMouseEnter={(e) => {
                                if (activeCategory !== category.id) {
                                    e.target.style.background = 'rgba(212, 175, 55, 0.2)';
                                    e.target.style.transform = 'translateY(-2px)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (activeCategory !== category.id) {
                                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                                    e.target.style.transform = 'translateY(0)';
                                }
                            }}
                        >
                            <span style={{ fontSize: '20px' }}>{category.icon}</span>
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Menu Items Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                    gap: '40px',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
                    transition: 'all 1s ease-out 0.6s'
                }}>
                    {menuItems[activeCategory]?.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                backdropFilter: 'blur(20px)',
                                border: item.featured ? '2px solid #d4af37' : '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '20px',
                                overflow: 'hidden',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.transform = 'translateY(-10px)';
                                e.target.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = 'none';
                            }}
                        >
                            {/* Featured Badge */}
                            {item.featured && (
                                <div style={{
                                    position: 'absolute',
                                    top: '20px',
                                    right: '20px',
                                    background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                    color: '#0a0a0a',
                                    padding: '8px 15px',
                                    borderRadius: '20px',
                                    fontSize: '12px',
                                    fontWeight: '600',
                                    zIndex: 2,
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px'
                                }}>
                                    Chef's Special
                                </div>
                            )}

                            {/* Image */}
                            <div style={{
                                position: 'relative',
                                height: '250px',
                                overflow: 'hidden'
                            }}>
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    unoptimized
                                    sizes="(max-width: 600px) 100vw, 400px"
                                    style={{
                                        objectFit: 'cover',
                                        transition: 'transform 0.3s ease'
                                    }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))',
                                    height: '100px'
                                }}></div>
                            </div>

                            {/* Content */}
                            <div style={{
                                padding: '30px'
                            }}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    marginBottom: '15px'
                                }}>
                                    <h3 style={{
                                        fontSize: '24px',
                                        fontWeight: '600',
                                        color: 'white',
                                        margin: 0,
                                        flex: 1
                                    }}>
                                        {item.name}
                                    </h3>
                                    <div style={{
                                        fontSize: '22px',
                                        fontWeight: '700',
                                        color: '#d4af37',
                                        marginLeft: '15px'
                                    }}>
                                        {item.price}
                                    </div>
                                </div>
                                <p style={{
                                    fontSize: '16px',
                                    color: 'rgba(255, 255, 255, 0.7)',
                                    lineHeight: '1.6',
                                    margin: '0 0 20px 0'
                                }}>
                                    {item.description}
                                </p>
                                <button style={{
                                    background: 'transparent',
                                    color: '#d4af37',
                                    border: '1px solid #d4af37',
                                    padding: '10px 20px',
                                    borderRadius: '25px',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#d4af37';
                                    e.target.style.color = '#0a0a0a';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'transparent';
                                    e.target.style.color = '#d4af37';
                                }}>
                                    Order Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View Full Menu CTA */}
                <div style={{
                    textAlign: 'center',
                    marginTop: '80px',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                    transition: 'all 1s ease-out 0.9s'
                }}>
                    <button style={{
                        background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                        color: '#0a0a0a',
                        border: 'none',
                        padding: '18px 40px',
                        borderRadius: '50px',
                        fontSize: '18px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 15px 40px rgba(212, 175, 55, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-3px)';
                        e.target.style.boxShadow = '0 20px 50px rgba(212, 175, 55, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 15px 40px rgba(212, 175, 55, 0.3)';
                    }}>
                        View Full Menu
                    </button>
                </div>
            </div>

            <style jsx>{`
                @media (max-width: 768px) {
                    div[style*="grid-template-columns: repeat(auto-fit, minmax(400px"] {
                        grid-template-columns: 1fr !important;
                    }
                    div[style*="minmax(400px"] {
                        min-width: unset !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Menu; 
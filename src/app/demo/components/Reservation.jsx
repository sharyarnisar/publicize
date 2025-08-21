"use client"
import React, { useState, useEffect, useRef } from 'react';

const Reservation = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        specialRequests: ''
    });
    const reservationRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (reservationRef.current) {
            observer.observe(reservationRef.current);
        }

        return () => {
            if (reservationRef.current) {
                observer.unobserve(reservationRef.current);
            }
        };
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Reservation submitted:', formData);
        // Here you would typically send the data to your backend
        alert('Reservation request submitted! We will contact you shortly to confirm.');
    };

    const timeSlots = [
        '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
        '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'
    ];

    const guestOptions = [
        { value: '1', label: '1 Guest' },
        { value: '2', label: '2 Guests' },
        { value: '3', label: '3 Guests' },
        { value: '4', label: '4 Guests' },
        { value: '5', label: '5 Guests' },
        { value: '6', label: '6 Guests' },
        { value: '7', label: '7 Guests' },
        { value: '8', label: '8+ Guests' }
    ];

    return (
        <section id="contact" ref={reservationRef} style={{
            padding: '120px 0',
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Elements */}
            <div style={{
                position: 'absolute',
                top: '50%',
                right: '-10%',
                width: '400px',
                height: '400px',
                background: 'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%)',
                borderRadius: '50%',
                transform: 'translateY(-50%)'
            }}></div>

            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px'
            }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '80px',
                    alignItems: 'start'
                }}>
                    {/* Left Content */}
                    <div style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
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
                            Reserve Your Table
                        </div>

                        <h2 style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            fontWeight: '700',
                            marginBottom: '30px',
                            lineHeight: '1.2',
                            background: 'linear-gradient(135deg, #ffffff 0%, #d4af37 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>
                            Book an Unforgettable
                            <span style={{
                                display: 'block',
                                background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}>
                                Experience
                            </span>
                        </h2>

                        <p style={{
                            fontSize: '18px',
                            color: 'rgba(255, 255, 255, 0.8)',
                            lineHeight: '1.8',
                            marginBottom: '40px'
                        }}>
                            Secure your seat at our culinary theater. Whether it's an intimate dinner 
                            for two or a celebration with friends, we'll ensure every moment is perfect.
                        </p>

                        {/* Contact Info */}
                        <div style={{
                            marginBottom: '40px'
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                marginBottom: '20px'
                            }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '20px',
                                    color: '#0a0a0a'
                                }}>
                                    📞
                                </div>
                                <div>
                                    <h4 style={{
                                        fontSize: '18px',
                                        fontWeight: '600',
                                        color: 'white',
                                        margin: '0 0 5px 0'
                                    }}>
                                        Phone
                                    </h4>
                                    <p style={{
                                        fontSize: '16px',
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        margin: 0
                                    }}>
                                        +1 (555) 123-4567
                                    </p>
                                </div>
                            </div>

                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                marginBottom: '20px'
                            }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '20px',
                                    color: '#0a0a0a'
                                }}>
                                    📍
                                </div>
                                <div>
                                    <h4 style={{
                                        fontSize: '18px',
                                        fontWeight: '600',
                                        color: 'white',
                                        margin: '0 0 5px 0'
                                    }}>
                                        Address
                                    </h4>
                                    <p style={{
                                        fontSize: '16px',
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        margin: 0
                                    }}>
                                        123 Culinary Boulevard, Fine Dining District
                                    </p>
                                </div>
                            </div>

                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px'
                            }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '20px',
                                    color: '#0a0a0a'
                                }}>
                                    🕒
                                </div>
                                <div>
                                    <h4 style={{
                                        fontSize: '18px',
                                        fontWeight: '600',
                                        color: 'white',
                                        margin: '0 0 5px 0'
                                    }}>
                                        Hours
                                    </h4>
                                    <p style={{
                                        fontSize: '16px',
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        margin: 0
                                    }}>
                                        Mon-Thu: 12:00-10:00 | Fri-Sun: 12:00-11:00
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Special Notice */}
                        <div style={{
                            background: 'rgba(212, 175, 55, 0.1)',
                            border: '1px solid rgba(212, 175, 55, 0.3)',
                            borderRadius: '15px',
                            padding: '25px',
                            marginTop: '30px'
                        }}>
                            <h4 style={{
                                fontSize: '18px',
                                fontWeight: '600',
                                color: '#d4af37',
                                margin: '0 0 10px 0'
                            }}>
                                Special Notice
                            </h4>
                            <p style={{
                                fontSize: '14px',
                                color: 'rgba(255, 255, 255, 0.8)',
                                margin: 0,
                                lineHeight: '1.6'
                            }}>
                                For parties of 8 or more, please call us directly. We require 48-hour 
                                advance notice for special dietary requirements or celebrations.
                            </p>
                        </div>
                    </div>

                    {/* Reservation Form */}
                    <div style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
                        transition: 'all 1s ease-out 0.3s'
                    }}>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '20px',
                            padding: '40px'
                        }}>
                            <h3 style={{
                                fontSize: '28px',
                                fontWeight: '600',
                                color: 'white',
                                marginBottom: '30px',
                                textAlign: 'center'
                            }}>
                                Make a Reservation
                            </h3>

                            <form onSubmit={handleSubmit}>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: '20px',
                                    marginBottom: '20px'
                                }}>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            color: '#d4af37',
                                            marginBottom: '8px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '1px'
                                        }}>
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'rgba(255, 255, 255, 0.1)',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                borderRadius: '10px',
                                                color: 'white',
                                                fontSize: '16px',
                                                outline: 'none',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        />
                                    </div>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            color: '#d4af37',
                                            marginBottom: '8px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '1px'
                                        }}>
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'rgba(255, 255, 255, 0.1)',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                borderRadius: '10px',
                                                color: 'white',
                                                fontSize: '16px',
                                                outline: 'none',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        />
                                    </div>
                                </div>

                                <div style={{
                                    marginBottom: '20px'
                                }}>
                                    <label style={{
                                        display: 'block',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        color: '#d4af37',
                                        marginBottom: '8px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px'
                                    }}>
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '15px',
                                            background: 'rgba(255, 255, 255, 0.1)',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            borderRadius: '10px',
                                            color: 'white',
                                            fontSize: '16px',
                                            outline: 'none',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                        onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                    />
                                </div>

                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr 1fr',
                                    gap: '20px',
                                    marginBottom: '20px'
                                }}>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            color: '#d4af37',
                                            marginBottom: '8px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '1px'
                                        }}>
                                            Date *
                                        </label>
                                        <input
                                            type="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleInputChange}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'rgba(255, 255, 255, 0.1)',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                borderRadius: '10px',
                                                color: 'white',
                                                fontSize: '16px',
                                                outline: 'none',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        />
                                    </div>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            color: '#d4af37',
                                            marginBottom: '8px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '1px'
                                        }}>
                                            Time *
                                        </label>
                                        <select
                                            name="time"
                                            value={formData.time}
                                            onChange={handleInputChange}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'rgba(255, 255, 255, 0.1)',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                borderRadius: '10px',
                                                color: 'white',
                                                fontSize: '16px',
                                                outline: 'none',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        >
                                            <option value="">Select Time</option>
                                            {timeSlots.map((slot, index) => (
                                                <option key={index} value={slot} style={{ background: '#1a1a1a', color: 'white' }}>
                                                    {slot}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            color: '#d4af37',
                                            marginBottom: '8px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '1px'
                                        }}>
                                            Guests *
                                        </label>
                                        <select
                                            name="guests"
                                            value={formData.guests}
                                            onChange={handleInputChange}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'rgba(255, 255, 255, 0.1)',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                borderRadius: '10px',
                                                color: 'white',
                                                fontSize: '16px',
                                                outline: 'none',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        >
                                            {guestOptions.map((option, index) => (
                                                <option key={index} value={option.value} style={{ background: '#1a1a1a', color: 'white' }}>
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div style={{
                                    marginBottom: '30px'
                                }}>
                                    <label style={{
                                        display: 'block',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        color: '#d4af37',
                                        marginBottom: '8px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px'
                                    }}>
                                        Special Requests
                                    </label>
                                    <textarea
                                        name="specialRequests"
                                        value={formData.specialRequests}
                                        onChange={handleInputChange}
                                        rows={4}
                                        placeholder="Any dietary restrictions, allergies, or special occasions..."
                                        style={{
                                            width: '100%',
                                            padding: '15px',
                                            background: 'rgba(255, 255, 255, 0.1)',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            borderRadius: '10px',
                                            color: 'white',
                                            fontSize: '16px',
                                            outline: 'none',
                                            transition: 'all 0.3s ease',
                                            resize: 'vertical'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                        onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    style={{
                                        width: '100%',
                                        background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                        color: '#0a0a0a',
                                        border: 'none',
                                        padding: '18px',
                                        borderRadius: '12px',
                                        fontSize: '18px',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        boxShadow: '0 15px 40px rgba(212, 175, 55, 0.3)'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 20px 50px rgba(212, 175, 55, 0.4)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = '0 15px 40px rgba(212, 175, 55, 0.3)';
                                    }}
                                >
                                    Reserve Your Table
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @media (max-width: 968px) {
                    div[style*="grid-template-columns: 1fr 1fr"]:first-of-type {
                        grid-template-columns: 1fr !important;
                        gap: 60px !important;
                    }
                    div[style*="grid-template-columns: 1fr 1fr"]:not(:first-of-type) {
                        grid-template-columns: 1fr !important;
                    }
                    div[style*="grid-template-columns: 1fr 1fr 1fr"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Reservation; 
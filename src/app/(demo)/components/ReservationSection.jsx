import React, { useState } from 'react';

const ReservationSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: 2,
        occasion: '',
        requests: ''
    });

    const timeSlots = [
        '17:30', '18:00', '18:30', '19:00', '19:30', 
        '20:00', '20:30', '21:00', '21:30', '22:00'
    ];

    const occasions = [
        'Anniversary', 'Birthday', 'Business Dinner', 
        'Date Night', 'Celebration', 'Other'
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Reservation submitted:', formData);
    };

    return (
        <section style={{
            background: 'linear-gradient(135deg, #000 0%, #111 50%, #000 100%)',
            color: '#fff',
            padding: '120px 0',
            position: 'relative'
        }}>
            {/* Background Pattern */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 70%)',
                zIndex: 1
            }}></div>

            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px',
                position: 'relative',
                zIndex: 2
            }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '80px',
                    alignItems: 'center'
                }}>
                    {/* Left Content */}
                    <div>
                        <h2 style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            fontWeight: '300',
                            color: '#d4af37',
                            marginBottom: '30px',
                            fontFamily: "'Playfair Display', serif",
                            lineHeight: '1.2'
                        }}>
                            Reserve Your
                            <br />
                            <span style={{ fontStyle: 'italic' }}>Table</span>
                        </h2>
                        
                        <p style={{
                            fontSize: '1.2rem',
                            color: 'rgba(255, 255, 255, 0.8)',
                            lineHeight: '1.6',
                            marginBottom: '40px',
                            fontWeight: '300'
                        }}>
                            Secure your place at our exclusive dining experience. 
                            Limited seating ensures an intimate and personalized evening.
                        </p>

                        {/* Contact Info */}
                        <div style={{
                            border: '1px solid rgba(212, 175, 55, 0.3)',
                            padding: '30px',
                            background: 'rgba(0, 0, 0, 0.3)',
                            backdropFilter: 'blur(10px)'
                        }}>
                            <h3 style={{
                                color: '#d4af37',
                                fontSize: '1.2rem',
                                marginBottom: '20px',
                                fontWeight: '300',
                                letterSpacing: '1px'
                            }}>
                                For Inquiries
                            </h3>
                            <div style={{ marginBottom: '15px' }}>
                                <span style={{
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    fontSize: '0.9rem',
                                    letterSpacing: '1px'
                                }}>
                                    Phone: +1 (555) 123-4567
                                </span>
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <span style={{
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    fontSize: '0.9rem',
                                    letterSpacing: '1px'
                                }}>
                                    Email: reservations@elegant.com
                                </span>
                            </div>
                            <div>
                                <span style={{
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    fontSize: '0.9rem',
                                    letterSpacing: '1px'
                                }}>
                                    Hours: Tue-Sat 6:00 PM - 11:00 PM
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Reservation Form */}
                    <div style={{
                        background: 'rgba(0, 0, 0, 0.8)',
                        padding: '50px',
                        border: '1px solid rgba(212, 175, 55, 0.3)',
                        backdropFilter: 'blur(20px)'
                    }}>
                        <form onSubmit={handleSubmit}>
                            <div style={{
                                display: 'grid',
                                gap: '25px'
                            }}>
                                {/* Name & Email */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: '20px'
                                }}>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            color: '#d4af37',
                                            fontSize: '0.9rem',
                                            marginBottom: '8px',
                                            letterSpacing: '1px',
                                            textTransform: 'uppercase'
                                        }}>
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'transparent',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                color: '#fff',
                                                fontSize: '1rem',
                                                outline: 'none',
                                                transition: 'border-color 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        />
                                    </div>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            color: '#d4af37',
                                            fontSize: '0.9rem',
                                            marginBottom: '8px',
                                            letterSpacing: '1px',
                                            textTransform: 'uppercase'
                                        }}>
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'transparent',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                color: '#fff',
                                                fontSize: '1rem',
                                                outline: 'none',
                                                transition: 'border-color 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div>
                                    <label style={{
                                        display: 'block',
                                        color: '#d4af37',
                                        fontSize: '0.9rem',
                                        marginBottom: '8px',
                                        letterSpacing: '1px',
                                        textTransform: 'uppercase'
                                    }}>
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                        style={{
                                            width: '100%',
                                            padding: '15px',
                                            background: 'transparent',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            color: '#fff',
                                            fontSize: '1rem',
                                            outline: 'none',
                                            transition: 'border-color 0.3s ease'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                        onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                    />
                                </div>

                                {/* Date & Time */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: '20px'
                                }}>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            color: '#d4af37',
                                            fontSize: '0.9rem',
                                            marginBottom: '8px',
                                            letterSpacing: '1px',
                                            textTransform: 'uppercase'
                                        }}>
                                            Date
                                        </label>
                                        <input
                                            type="date"
                                            value={formData.date}
                                            onChange={(e) => setFormData({...formData, date: e.target.value})}
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'transparent',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                color: '#fff',
                                                fontSize: '1rem',
                                                outline: 'none',
                                                transition: 'border-color 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        />
                                    </div>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            color: '#d4af37',
                                            fontSize: '0.9rem',
                                            marginBottom: '8px',
                                            letterSpacing: '1px',
                                            textTransform: 'uppercase'
                                        }}>
                                            Time
                                        </label>
                                        <select
                                            value={formData.time}
                                            onChange={(e) => setFormData({...formData, time: e.target.value})}
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'transparent',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                color: '#fff',
                                                fontSize: '1rem',
                                                outline: 'none',
                                                transition: 'border-color 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        >
                                            <option value="">Select Time</option>
                                            {timeSlots.map((time) => (
                                                <option key={time} value={time} style={{ background: '#000' }}>
                                                    {time}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Guests & Occasion */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: '20px'
                                }}>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            color: '#d4af37',
                                            fontSize: '0.9rem',
                                            marginBottom: '8px',
                                            letterSpacing: '1px',
                                            textTransform: 'uppercase'
                                        }}>
                                            Guests
                                        </label>
                                        <select
                                            value={formData.guests}
                                            onChange={(e) => setFormData({...formData, guests: e.target.value})}
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'transparent',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                color: '#fff',
                                                fontSize: '1rem',
                                                outline: 'none',
                                                transition: 'border-color 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        >
                                            {[1,2,3,4,5,6,7,8].map((num) => (
                                                <option key={num} value={num} style={{ background: '#000' }}>
                                                    {num} {num === 1 ? 'Guest' : 'Guests'}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            color: '#d4af37',
                                            fontSize: '0.9rem',
                                            marginBottom: '8px',
                                            letterSpacing: '1px',
                                            textTransform: 'uppercase'
                                        }}>
                                            Occasion
                                        </label>
                                        <select
                                            value={formData.occasion}
                                            onChange={(e) => setFormData({...formData, occasion: e.target.value})}
                                            style={{
                                                width: '100%',
                                                padding: '15px',
                                                background: 'transparent',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                color: '#fff',
                                                fontSize: '1rem',
                                                outline: 'none',
                                                transition: 'border-color 0.3s ease'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        >
                                            <option value="">Select Occasion</option>
                                            {occasions.map((occasion) => (
                                                <option key={occasion} value={occasion} style={{ background: '#000' }}>
                                                    {occasion}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Special Requests */}
                                <div>
                                    <label style={{
                                        display: 'block',
                                        color: '#d4af37',
                                        fontSize: '0.9rem',
                                        marginBottom: '8px',
                                        letterSpacing: '1px',
                                        textTransform: 'uppercase'
                                    }}>
                                        Special Requests
                                    </label>
                                    <textarea
                                        value={formData.requests}
                                        onChange={(e) => setFormData({...formData, requests: e.target.value})}
                                        rows={4}
                                        style={{
                                            width: '100%',
                                            padding: '15px',
                                            background: 'transparent',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            color: '#fff',
                                            fontSize: '1rem',
                                            outline: 'none',
                                            resize: 'vertical',
                                            transition: 'border-color 0.3s ease'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                                        onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                                        placeholder="Dietary restrictions, seating preferences, etc."
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    style={{
                                        width: '100%',
                                        padding: '20px',
                                        background: '#d4af37',
                                        border: 'none',
                                        color: '#000',
                                        fontSize: '1rem',
                                        fontWeight: '400',
                                        letterSpacing: '2px',
                                        textTransform: 'uppercase',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        marginTop: '10px'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.background = '#f4e4bc';
                                        e.target.style.transform = 'translateY(-2px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.background = '#d4af37';
                                        e.target.style.transform = 'translateY(0)';
                                    }}
                                >
                                    Confirm Reservation
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ReservationSection; 
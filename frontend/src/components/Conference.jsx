import React, { useState } from 'react';
import { Calendar, MapPin, ArrowRight, Users } from 'lucide-react';

const Conference = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showSuccess, setShowSuccess] = useState(null);

  const events = [
    {
      title: 'GRC Summit 2025',
      date: 'March 15-17, 2025',
      location: 'San Francisco, CA',
      type: 'Conference',
      description: 'Join us at the leading Governance, Risk & Compliance summit. Learn how AIGC is transforming enterprise AI security.',
      attendees: '5,000+'
    },
    {
      title: 'AI Security Webinar',
      date: 'April 5, 2025',
      location: 'Virtual Event',
      type: 'Webinar',
      description: 'Deep dive into AI data governance best practices with our security experts.',
      attendees: '2,000+'
    },
    {
      title: 'RSA Conference 2025',
      date: 'May 20-23, 2025',
      location: 'Las Vegas, NV',
      type: 'Conference',
      description: 'Visit our booth at RSA Conference to see AIGC live demos and meet our team.',
      attendees: '40,000+'
    }
  ];

  const handleCTA = (eventTitle) => {
    setShowSuccess(eventTitle);
    setTimeout(() => setShowSuccess(null), 3000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % events.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + events.length) % events.length);
  };

  return (
    <div style={{
      background: '#000000',
      padding: '160px 7.6923%',
      position: 'relative'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '80px'
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
            marginBottom: '24px'
          }}>
            Meet Us at Upcoming Events
          </h2>
          <p style={{
            fontSize: '20px',
            fontWeight: 400,
            lineHeight: 1.5,
            color: 'rgba(255, 255, 255, 0.85)',
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            Connect with our team at industry-leading conferences and webinars
          </p>
        </div>

        {/* Carousel Container */}
        <div style={{
          position: 'relative',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          {/* Main Event Card */}
          <div style={{
            background: '#121212',
            border: '2px solid rgba(0, 255, 209, 0.3)',
            borderRadius: '0px',
            padding: '60px',
            minHeight: '400px',
            position: 'relative',
            overflow: 'hidden',
            transition: 'all 0.5s ease-in-out'
          }}>
            {/* Background Grid */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `
                repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0, 255, 209, 0.03) 1px, rgba(0, 255, 209, 0.03) 30px),
                repeating-linear-gradient(-90deg, transparent, transparent 1px, rgba(0, 255, 209, 0.03) 1px, rgba(0, 255, 209, 0.03) 30px)
              `,
              backgroundSize: '30px 30px',
              pointerEvents: 'none'
            }} />

            {/* Glow Effect */}
            <div style={{
              position: 'absolute',
              top: '50%',
              right: '0',
              transform: 'translateY(-50%)',
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle, rgba(0, 255, 209, 0.15) 0%, transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(80px)',
              pointerEvents: 'none'
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* Event Type Badge */}
              <div style={{
                display: 'inline-block',
                background: 'rgba(0, 255, 209, 0.2)',
                border: '1px solid #00FFD1',
                padding: '8px 16px',
                fontSize: '14px',
                fontWeight: 600,
                color: '#00FFD1',
                marginBottom: '24px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                {events[currentSlide].type}
              </div>

              {/* Event Title */}
              <h3 style={{
                fontSize: '36px',
                fontWeight: 600,
                lineHeight: 1.2,
                color: '#FFFFFF',
                marginBottom: '24px'
              }}>
                {events[currentSlide].title}
              </h3>

              {/* Event Details */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                marginBottom: '32px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <Calendar size={20} style={{ color: '#00FFD1' }} />
                  <span style={{
                    fontSize: '18px',
                    fontWeight: 500,
                    color: 'rgba(255, 255, 255, 0.85)'
                  }}>
                    {events[currentSlide].date}
                  </span>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <MapPin size={20} style={{ color: '#00FFD1' }} />
                  <span style={{
                    fontSize: '18px',
                    fontWeight: 500,
                    color: 'rgba(255, 255, 255, 0.85)'
                  }}>
                    {events[currentSlide].location}
                  </span>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <Users size={20} style={{ color: '#00FFD1' }} />
                  <span style={{
                    fontSize: '18px',
                    fontWeight: 500,
                    color: 'rgba(255, 255, 255, 0.85)'
                  }}>
                    {events[currentSlide].attendees} Expected Attendees
                  </span>
                </div>
              </div>

              {/* Description */}
              <p style={{
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: 1.6,
                color: 'rgba(255, 255, 255, 0.7)',
                marginBottom: '32px',
                maxWidth: '700px'
              }}>
                {events[currentSlide].description}
              </p>

              {/* CTA Button */}
              <button
                onClick={() => handleCTA(events[currentSlide].title)}
                style={{
                  background: '#00FFD1',
                  color: '#000000',
                  border: 'none',
                  borderRadius: '0px',
                  padding: '16px 32px',
                  fontSize: '18px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.4s ease-in-out',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(0, 255, 209, 0.1)';
                  e.target.style.color = '#00FFD1';
                  e.target.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#00FFD1';
                  e.target.style.color = '#000000';
                  e.target.style.transform = 'translateX(0)';
                }}
              >
                {events[currentSlide].type === 'Webinar' ? 'Register Now' : 'Book Meeting'}
                <ArrowRight size={20} />
              </button>

              {/* Success Message */}
              {showSuccess === events[currentSlide].title && (
                <div style={{
                  marginTop: '16px',
                  padding: '12px 20px',
                  background: 'rgba(0, 255, 209, 0.2)',
                  border: '1px solid #00FFD1',
                  borderRadius: '0px',
                  color: '#00FFD1',
                  fontSize: '14px',
                  fontWeight: 500,
                  display: 'inline-block',
                  animation: 'fadeIn 0.3s ease-in'
                }}>
                  ✓ Registration confirmed! Check your email for details.
                </div>
              )}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            style={{
              position: 'absolute',
              left: '-60px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '48px',
              height: '48px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '0px',
              color: '#FFFFFF',
              fontSize: '24px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#00FFD1';
              e.target.style.color = '#000000';
              e.target.style.borderColor = '#00FFD1';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              e.target.style.color = '#FFFFFF';
              e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            }}
          >
            ←
          </button>

          <button
            onClick={nextSlide}
            style={{
              position: 'absolute',
              right: '-60px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '48px',
              height: '48px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '0px',
              color: '#FFFFFF',
              fontSize: '24px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#00FFD1';
              e.target.style.color = '#000000';
              e.target.style.borderColor = '#00FFD1';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              e.target.style.color = '#FFFFFF';
              e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            }}
          >
            →
          </button>

          {/* Slide Indicators */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            marginTop: '40px'
          }}>
            {events.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                style={{
                  width: currentSlide === index ? '40px' : '12px',
                  height: '12px',
                  background: currentSlide === index ? '#00FFD1' : 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  borderRadius: '0px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Conference;
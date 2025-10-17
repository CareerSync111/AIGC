import React, { useState } from 'react';
import { Zap, ArrowRight } from 'lucide-react';

const CTABanner = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCTA = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div style={{
      background: '#000000',
      padding: '160px 7.6923%',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Effects */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(0, 255, 209, 0.2) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(100px)',
        pointerEvents: 'none'
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(0, 255, 209, 0.15) 0%, rgba(0, 0, 0, 0.3) 100%)',
          border: '2px solid #00FFD1',
          borderRadius: '0px',
          padding: '80px 60px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Grid Background */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0, 255, 209, 0.05) 1px, rgba(0, 255, 209, 0.05) 40px),
              repeating-linear-gradient(-90deg, transparent, transparent 1px, rgba(0, 255, 209, 0.05) 1px, rgba(0, 255, 209, 0.05) 40px)
            `,
            backgroundSize: '40px 40px',
            pointerEvents: 'none'
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Alert Icon */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '80px',
              height: '80px',
              background: 'rgba(0, 255, 209, 0.2)',
              border: '2px solid #00FFD1',
              borderRadius: '50%',
              marginBottom: '32px',
              animation: 'pulse 2s ease-in-out infinite'
            }}>
              <Zap size={40} style={{ color: '#00FFD1' }} />
            </div>

            <h2 style={{
              fontSize: '48px',
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              marginBottom: '24px',
              maxWidth: '900px',
              margin: '0 auto 24px'
            }}>
              Protect Your AI Data Before Regulators Do.
            </h2>

            <p style={{
              fontSize: '20px',
              fontWeight: 400,
              lineHeight: 1.5,
              color: 'rgba(255, 255, 255, 0.85)',
              marginBottom: '48px',
              maxWidth: '700px',
              margin: '0 auto 48px'
            }}>
              Don't wait for a data breach or compliance audit. Start securing your enterprise AI today with our sandbox environment.
            </p>

            {/* CTA Button */}
            <button
              onClick={handleCTA}
              style={{
                background: '#00FFD1',
                color: '#000000',
                border: 'none',
                borderRadius: '0px',
                padding: '20px 48px',
                fontSize: '20px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.4s ease-in-out',
                minHeight: '64px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '16px',
                boxShadow: '0 10px 40px rgba(0, 255, 209, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#FFFFFF';
                e.target.style.color = '#000000';
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 20px 60px rgba(0, 255, 209, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#00FFD1';
                e.target.style.color = '#000000';
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 10px 40px rgba(0, 255, 209, 0.3)';
              }}
            >
              Launch Sandbox
              <ArrowRight size={24} />
            </button>

            {/* Success Message */}
            {showSuccess && (
              <div style={{
                marginTop: '24px',
                padding: '16px 24px',
                background: 'rgba(0, 0, 0, 0.8)',
                border: '1px solid #00FFD1',
                borderRadius: '0px',
                color: '#00FFD1',
                fontSize: '16px',
                fontWeight: 500,
                display: 'inline-block',
                animation: 'fadeIn 0.3s ease-in'
              }}>
                ✓ Sandbox environment is being prepared! Check your email for access.
              </div>
            )}

            {/* Trust Badges */}
            <div style={{
              marginTop: '60px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '40px',
              flexWrap: 'wrap'
            }}>
              {['SOC 2 Type II', 'GDPR Compliant', 'ISO 27001', 'HIPAA Ready'].map((badge, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '12px 24px',
                    background: 'rgba(0, 0, 0, 0.6)',
                    border: '1px solid rgba(0, 255, 209, 0.3)',
                    borderRadius: '0px',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'rgba(255, 255, 255, 0.85)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default CTABanner;
import React, { useState } from 'react';
import { Shield, Zap, Database, Eye } from 'lucide-react';
import { Button } from './ui/button';

const Hero = () => {
  const [showDemoSuccess, setShowDemoSuccess] = useState(false);
  const [showTrialSuccess, setShowTrialSuccess] = useState(false);

  const handleBookDemo = () => {
    setShowDemoSuccess(true);
    setTimeout(() => setShowDemoSuccess(false), 3000);
  };

  const handleFreeTrial = () => {
    setShowTrialSuccess(true);
    setTimeout(() => setShowTrialSuccess(false), 3000);
  };

  return (
    <div className="hero-section" style={{
      position: 'relative',
      minHeight: '100vh',
      background: '#000000',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '160px 7.6923%'
    }}>
      {/* Animated Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        opacity: 0.3,
        pointerEvents: 'none'
      }}>
        {/* Glowing orbs */}
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(0, 255, 209, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: 'float 8s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '20%',
          right: '10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(0, 255, 209, 0.2) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          animation: 'float 10s ease-in-out infinite reverse'
        }} />
        
        {/* Grid overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255, 255, 255, 0.03) 1px, rgba(255, 255, 255, 0.03) 60px),
            repeating-linear-gradient(-90deg, transparent, transparent 1px, rgba(255, 255, 255, 0.03) 1px, rgba(255, 255, 255, 0.03) 60px)
          `,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Fixed Header */}
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        background: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '20px 7.6923%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 100,
        height: '80px',
        boxSizing: 'border-box'
      }}>
        <div style={{
          fontSize: '24px',
          fontWeight: 700,
          color: '#00FFD1',
          letterSpacing: '-0.5px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <Shield size={28} style={{ color: '#00FFD1' }} />
          AIGC
        </div>
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px'
        }}>
          <a href="#features" style={{
            color: '#4D4D4D',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: 400,
            transition: 'color 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.color = '#FFFFFF'}
          onMouseLeave={(e) => e.target.style.color = '#4D4D4D'}
          >Features</a>
          <a href="#pricing" style={{
            color: '#4D4D4D',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: 400,
            transition: 'color 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.color = '#FFFFFF'}
          onMouseLeave={(e) => e.target.style.color = '#4D4D4D'}
          >Pricing</a>
          <a href="#case-study" style={{
            color: '#4D4D4D',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: 400,
            transition: 'color 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.color = '#FFFFFF'}
          onMouseLeave={(e) => e.target.style.color = '#4D4D4D'}
          >Case Studies</a>
          <button
            onClick={handleBookDemo}
            style={{
              background: '#00FFD1',
              color: '#000000',
              border: 'none',
              borderRadius: '0px',
              padding: '12px 24px',
              fontSize: '18px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.4s ease-in-out'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(0, 255, 209, 0.1)';
              e.target.style.color = '#00FFD1';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#00FFD1';
              e.target.style.color = '#000000';
            }}
          >Book Demo</button>
        </nav>
      </header>

      {/* Hero Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '1000px',
        textAlign: 'center'
      }}>
        {/* Floating Shield Icon */}
        <div style={{
          marginBottom: '40px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '120px',
          height: '120px',
          background: 'rgba(0, 255, 209, 0.1)',
          border: '2px solid #00FFD1',
          borderRadius: '0px',
          animation: 'pulse 3s ease-in-out infinite'
        }}>
          <Shield size={64} style={{ color: '#00FFD1' }} />
        </div>

        <h1 style={{
          fontSize: '66px',
          fontWeight: 600,
          lineHeight: 1.1,
          letterSpacing: '-0.62px',
          color: '#FFFFFF',
          marginBottom: '32px'
        }}>
          The Firewall for AI Data.
        </h1>

        <p style={{
          fontSize: '20px',
          fontWeight: 500,
          lineHeight: 1.5,
          color: 'rgba(255, 255, 255, 0.85)',
          marginBottom: '60px',
          maxWidth: '800px',
          margin: '0 auto 60px'
        }}>
          Track, classify, and protect every AI prompt and response across your enterprise tools.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={handleBookDemo}
            style={{
              background: '#00FFD1',
              color: '#000000',
              border: 'none',
              borderRadius: '0px',
              padding: '18px 36px',
              fontSize: '18px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.4s ease-in-out',
              minHeight: '56px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(0, 255, 209, 0.1)';
              e.target.style.color = '#00FFD1';
              e.target.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#00FFD1';
              e.target.style.color = '#000000';
              e.target.style.transform = 'scale(1)';
            }}
          >
            Book Demo
            <Zap size={20} />
          </button>

          <button
            onClick={handleFreeTrial}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '0px',
              padding: '18px 36px',
              fontSize: '18px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.4s ease-in-out',
              minHeight: '56px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#FFFFFF';
              e.target.style.color = '#000000';
              e.target.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              e.target.style.color = '#FFFFFF';
              e.target.style.transform = 'scale(1)';
            }}
          >
            Try Free for 30 Days
            <Database size={20} />
          </button>
        </div>

        {/* Success Messages */}
        {showDemoSuccess && (
          <div style={{
            marginTop: '24px',
            padding: '16px 24px',
            background: 'rgba(0, 255, 209, 0.2)',
            border: '1px solid #00FFD1',
            borderRadius: '0px',
            color: '#00FFD1',
            fontSize: '16px',
            fontWeight: 500,
            animation: 'fadeIn 0.3s ease-in'
          }}>
            ✓ Demo request received! Our team will contact you shortly.
          </div>
        )}
        {showTrialSuccess && (
          <div style={{
            marginTop: '24px',
            padding: '16px 24px',
            background: 'rgba(0, 255, 209, 0.2)',
            border: '1px solid #00FFD1',
            borderRadius: '0px',
            color: '#00FFD1',
            fontSize: '16px',
            fontWeight: 500,
            animation: 'fadeIn 0.3s ease-in'
          }}>
            ✓ Free trial activated! Check your email for access credentials.
          </div>
        )}

        {/* Floating Data Particles */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '10%',
          width: '4px',
          height: '4px',
          background: '#00FFD1',
          borderRadius: '50%',
          boxShadow: '0 0 10px #00FFD1',
          animation: 'float 6s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          top: '30%',
          right: '15%',
          width: '6px',
          height: '6px',
          background: '#00FFD1',
          borderRadius: '50%',
          boxShadow: '0 0 10px #00FFD1',
          animation: 'float 7s ease-in-out infinite 1s'
        }} />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Hero;
import React from 'react';
import { Search, Brain, Shield, Bell } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Search,
      title: 'Prompt Tracker',
      description: 'Monitor every AI prompt and response across ChatGPT, Gemini, and Copilot. Complete visibility into your enterprise AI usage.',
      color: '#00FFD1'
    },
    {
      icon: Brain,
      title: 'AI Data Classifier',
      description: 'Automatically classify sensitive data using advanced ML models. PII, financial data, and trade secrets identified in milliseconds.',
      color: '#00FFD1'
    },
    {
      icon: Shield,
      title: 'Compliance Dashboard',
      description: 'Real-time compliance monitoring for GDPR, SOC 2, HIPAA, and more. Audit-ready reports at your fingertips.',
      color: '#00FFD1'
    },
    {
      icon: Bell,
      title: 'Risk Alerts',
      description: 'Instant notifications when high-risk AI interactions are detected. Prevent data breaches before they happen.',
      color: '#00FFD1'
    }
  ];

  return (
    <div id="features" style={{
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
          marginBottom: '100px'
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
            marginBottom: '24px'
          }}>
            Enterprise-Grade AI Governance
          </h2>
          <p style={{
            fontSize: '20px',
            fontWeight: 400,
            lineHeight: 1.5,
            color: 'rgba(255, 255, 255, 0.85)',
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            Comprehensive protection for your AI-powered organization
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '60px 40px'
        }}>
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                background: '#121212',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '0px',
                padding: '40px',
                transition: 'all 0.4s ease-in-out',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = '1px solid #00FFD1';
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 255, 209, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Background Gradient */}
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '200px',
                height: '200px',
                background: 'radial-gradient(circle, rgba(0, 255, 209, 0.1) 0%, transparent 70%)',
                borderRadius: '50%',
                filter: 'blur(40px)',
                pointerEvents: 'none'
              }} />

              {/* Icon */}
              <div style={{
                width: '80px',
                height: '80px',
                background: 'rgba(0, 255, 209, 0.1)',
                border: '2px solid #00FFD1',
                borderRadius: '0px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '32px',
                position: 'relative',
                zIndex: 1
              }}>
                <feature.icon size={40} style={{ color: feature.color }} />
              </div>

              {/* Content */}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: 600,
                  lineHeight: 1.3,
                  color: '#FFFFFF',
                  marginBottom: '16px'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  fontSize: '16px',
                  fontWeight: 400,
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.7)'
                }}>
                  {feature.description}
                </p>
              </div>

              {/* Hover Arrow */}
              <div style={{
                position: 'absolute',
                bottom: '20px',
                right: '20px',
                color: '#00FFD1',
                fontSize: '24px',
                opacity: 0,
                transition: 'opacity 0.4s ease-in-out'
              }}
              className="hover-arrow"
              >
                →
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .feature-card:hover .hover-arrow {
          opacity: 1;
        }
      `}</style>
    </div>
  );
};

export default Features;
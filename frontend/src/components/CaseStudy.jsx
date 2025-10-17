import React from 'react';
import { TrendingUp, Clock, Shield } from 'lucide-react';

const CaseStudy = () => {
  const companies = [
    { name: 'AMEX', industry: 'Financial Services' },
    { name: 'DELOITTE', industry: 'Consulting' },
    { name: 'HSBC', industry: 'Banking' },
    { name: 'JPMORGAN', industry: 'Investment Banking' }
  ];

  const stats = [
    { icon: Clock, value: '300+', label: 'Audit Hours Saved', sublabel: 'Per quarter' },
    { icon: TrendingUp, value: '45%', label: 'Risk Reduction', sublabel: 'In first 6 months' },
    { icon: Shield, value: '99.9%', label: 'Detection Accuracy', sublabel: 'For sensitive data' }
  ];

  return (
    <div id="case-study" style={{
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
            Trusted by Leading Global Enterprises
          </h2>
          <p style={{
            fontSize: '20px',
            fontWeight: 400,
            lineHeight: 1.5,
            color: 'rgba(255, 255, 255, 0.85)',
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            Fortune 500 companies rely on AIGC to protect their AI data
          </p>
        </div>

        {/* Company Logos */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '100px'
        }}>
          {companies.map((company, idx) => (
            <div
              key={idx}
              style={{
                background: '#121212',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '0px',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                minHeight: '180px',
                transition: 'all 0.4s ease-in-out',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = '1px solid #00FFD1';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 10px 40px rgba(0, 255, 209, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Glow Effect */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '150px',
                height: '150px',
                background: 'radial-gradient(circle, rgba(0, 255, 209, 0.1) 0%, transparent 70%)',
                borderRadius: '50%',
                filter: 'blur(30px)',
                pointerEvents: 'none',
                opacity: 0,
                transition: 'opacity 0.4s ease-in-out'
              }}
              className="company-glow"
              />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                  fontSize: '32px',
                  fontWeight: 700,
                  color: '#00FFD1',
                  marginBottom: '12px',
                  letterSpacing: '2px'
                }}>
                  {company.name}
                </div>
                <div style={{
                  fontSize: '14px',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.6)',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {company.industry}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Case Study */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(0, 255, 209, 0.1) 0%, rgba(0, 0, 0, 0.2) 100%)',
          border: '2px solid rgba(0, 255, 209, 0.3)',
          borderRadius: '0px',
          padding: '60px',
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
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0, 255, 209, 0.03) 1px, rgba(0, 255, 209, 0.03) 30px),
              repeating-linear-gradient(-90deg, transparent, transparent 1px, rgba(0, 255, 209, 0.03) 1px, rgba(0, 255, 209, 0.03) 30px)
            `,
            backgroundSize: '30px 30px',
            pointerEvents: 'none'
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              display: 'inline-block',
              background: 'rgba(0, 255, 209, 0.2)',
              border: '1px solid #00FFD1',
              padding: '8px 16px',
              fontSize: '14px',
              fontWeight: 600,
              color: '#00FFD1',
              marginBottom: '32px',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Featured Case Study
            </div>

            <h3 style={{
              fontSize: '32px',
              fontWeight: 600,
              lineHeight: 1.25,
              color: '#FFFFFF',
              marginBottom: '24px',
              maxWidth: '800px'
            }}>
              "AIGC helped us achieve SOC 2 compliance in record time while protecting our AI-driven workflows."
            </h3>

            <p style={{
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: 1.5,
              color: 'rgba(255, 255, 255, 0.85)',
              marginBottom: '48px'
            }}>
              — Chief Information Security Officer, Fortune 100 Financial Services
            </p>

            {/* Stats Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '40px'
            }}>
              {stats.map((stat, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px'
                }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(0, 255, 209, 0.1)',
                    border: '1px solid #00FFD1',
                    borderRadius: '0px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <stat.icon size={24} style={{ color: '#00FFD1' }} />
                  </div>
                  <div>
                    <div style={{
                      fontSize: '36px',
                      fontWeight: 700,
                      color: '#00FFD1',
                      lineHeight: 1,
                      marginBottom: '8px'
                    }}>
                      {stat.value}
                    </div>
                    <div style={{
                      fontSize: '16px',
                      fontWeight: 600,
                      color: '#FFFFFF',
                      marginBottom: '4px'
                    }}>
                      {stat.label}
                    </div>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: 400,
                      color: 'rgba(255, 255, 255, 0.6)'
                    }}>
                      {stat.sublabel}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .company-logo:hover .company-glow {
          opacity: 1;
        }
      `}</style>
    </div>
  );
};

export default CaseStudy;
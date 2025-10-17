import React, { useState } from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [showSuccess, setShowSuccess] = useState(null);

  const plans = [
    {
      name: 'Starter',
      price: isYearly ? 39 : 49,
      period: isYearly ? 'per month (billed yearly)' : 'per month',
      description: 'Perfect for small teams getting started with AI governance',
      features: [
        'Up to 10,000 AI prompts/month',
        'Basic prompt tracking',
        'Email alerts',
        'Standard compliance dashboard',
        '5 user seats',
        'Email support'
      ],
      cta: 'Start Free Trial',
      highlighted: false
    },
    {
      name: 'Pro',
      price: isYearly ? 399 : 499,
      period: isYearly ? 'per month (billed yearly)' : 'per month',
      description: 'For growing enterprises with advanced AI governance needs',
      features: [
        'Unlimited AI prompts',
        'Advanced data classification',
        'Real-time risk alerts',
        'Custom compliance rules',
        'Unlimited user seats',
        'API access',
        'Priority support',
        'Dedicated account manager'
      ],
      cta: 'Start Free Trial',
      highlighted: true,
      badge: 'Most Popular'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'tailored to your needs',
      description: 'Complete AI governance solution for large organizations',
      features: [
        'Everything in Pro',
        'Custom integrations',
        'On-premise deployment',
        'Advanced analytics & reporting',
        'White-label options',
        'SLA guarantees',
        '24/7 dedicated support',
        'Custom ML models'
      ],
      cta: 'Contact Sales',
      highlighted: false
    }
  ];

  const handleCTA = (planName) => {
    setShowSuccess(planName);
    setTimeout(() => setShowSuccess(null), 3000);
  };

  return (
    <div id="pricing" style={{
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
          marginBottom: '60px'
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
            marginBottom: '24px'
          }}>
            Simple, Transparent Pricing
          </h2>
          <p style={{
            fontSize: '20px',
            fontWeight: 400,
            lineHeight: 1.5,
            color: 'rgba(255, 255, 255, 0.85)',
            marginBottom: '48px'
          }}>
            Start protecting your AI data today with our 30-day free trial
          </p>

          {/* Yearly Toggle */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '16px',
            background: '#121212',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '8px 24px',
            borderRadius: '0px'
          }}>
            <span style={{
              fontSize: '16px',
              fontWeight: 500,
              color: !isYearly ? '#00FFD1' : 'rgba(255, 255, 255, 0.6)',
              transition: 'color 0.3s ease'
            }}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              style={{
                position: 'relative',
                width: '56px',
                height: '28px',
                background: isYearly ? '#00FFD1' : 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                borderRadius: '0px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{
                position: 'absolute',
                top: '4px',
                left: isYearly ? 'calc(100% - 24px)' : '4px',
                width: '20px',
                height: '20px',
                background: '#000000',
                borderRadius: '0px',
                transition: 'left 0.3s ease'
              }} />
            </button>
            <span style={{
              fontSize: '16px',
              fontWeight: 500,
              color: isYearly ? '#00FFD1' : 'rgba(255, 255, 255, 0.6)',
              transition: 'color 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              Yearly
              <span style={{
                background: 'rgba(0, 255, 209, 0.2)',
                color: '#00FFD1',
                padding: '4px 8px',
                fontSize: '12px',
                fontWeight: 600,
                borderRadius: '0px'
              }}>
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '40px',
          marginBottom: '60px'
        }}>
          {plans.map((plan, index) => (
            <div
              key={index}
              style={{
                background: plan.highlighted ? 'linear-gradient(135deg, rgba(0, 255, 209, 0.1) 0%, rgba(0, 0, 0, 0.5) 100%)' : '#121212',
                border: plan.highlighted ? '2px solid #00FFD1' : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '0px',
                padding: '48px',
                position: 'relative',
                transition: 'all 0.4s ease-in-out',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column'
              }}
              onMouseEnter={(e) => {
                if (!plan.highlighted) {
                  e.currentTarget.style.border = '1px solid #00FFD1';
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 255, 209, 0.2)';
                }
              }}
              onMouseLeave={(e) => {
                if (!plan.highlighted) {
                  e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }
              }}
            >
              {/* Badge */}
              {plan.badge && (
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: '#00FFD1',
                  color: '#000000',
                  padding: '6px 12px',
                  fontSize: '12px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {plan.badge}
                </div>
              )}

              {/* Plan Header */}
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  marginBottom: '8px'
                }}>
                  {plan.name}
                </h3>
                <p style={{
                  fontSize: '14px',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.7)',
                  lineHeight: 1.5
                }}>
                  {plan.description}
                </p>
              </div>

              {/* Pricing */}
              <div style={{ marginBottom: '32px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '8px',
                  marginBottom: '8px'
                }}>
                  {typeof plan.price === 'number' && (
                    <span style={{
                      fontSize: '18px',
                      fontWeight: 500,
                      color: '#00FFD1'
                    }}>$</span>
                  )}
                  <span style={{
                    fontSize: '48px',
                    fontWeight: 700,
                    color: '#00FFD1',
                    lineHeight: 1
                  }}>
                    {plan.price}
                  </span>
                </div>
                <p style={{
                  fontSize: '14px',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.6)'
                }}>
                  {plan.period}
                </p>
              </div>

              {/* Features */}
              <div style={{
                flex: 1,
                marginBottom: '32px'
              }}>
                {plan.features.map((feature, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      marginBottom: '16px'
                    }}
                  >
                    <div style={{
                      width: '20px',
                      height: '20px',
                      background: 'rgba(0, 255, 209, 0.2)',
                      border: '1px solid #00FFD1',
                      borderRadius: '0px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}>
                      <Check size={14} style={{ color: '#00FFD1' }} />
                    </div>
                    <span style={{
                      fontSize: '16px',
                      fontWeight: 400,
                      color: 'rgba(255, 255, 255, 0.85)',
                      lineHeight: 1.5
                    }}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button
                onClick={() => handleCTA(plan.name)}
                style={{
                  width: '100%',
                  background: plan.highlighted ? '#00FFD1' : 'rgba(255, 255, 255, 0.1)',
                  color: plan.highlighted ? '#000000' : '#FFFFFF',
                  border: 'none',
                  borderRadius: '0px',
                  padding: '18px 24px',
                  fontSize: '18px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.4s ease-in-out',
                  minHeight: '56px'
                }}
                onMouseEnter={(e) => {
                  if (plan.highlighted) {
                    e.target.style.background = 'rgba(0, 255, 209, 0.1)';
                    e.target.style.color = '#00FFD1';
                  } else {
                    e.target.style.background = '#FFFFFF';
                    e.target.style.color = '#000000';
                  }
                  e.target.style.transform = 'scale(1.02)';
                }}
                onMouseLeave={(e) => {
                  if (plan.highlighted) {
                    e.target.style.background = '#00FFD1';
                    e.target.style.color = '#000000';
                  } else {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.color = '#FFFFFF';
                  }
                  e.target.style.transform = 'scale(1)';
                }}
              >
                {plan.cta}
              </button>

              {/* Success Message */}
              {showSuccess === plan.name && (
                <div style={{
                  marginTop: '16px',
                  padding: '12px 16px',
                  background: 'rgba(0, 255, 209, 0.2)',
                  border: '1px solid #00FFD1',
                  borderRadius: '0px',
                  color: '#00FFD1',
                  fontSize: '14px',
                  fontWeight: 500,
                  textAlign: 'center',
                  animation: 'fadeIn 0.3s ease-in'
                }}>
                  ✓ {plan.name === 'Enterprise' ? 'Sales team will contact you shortly!' : 'Free trial activated!'}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div style={{
          textAlign: 'center',
          padding: '40px',
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '0px'
        }}>
          <p style={{
            fontSize: '16px',
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.85)',
            lineHeight: 1.6
          }}>
            All plans include: SSL encryption • SOC 2 Type II compliant • GDPR ready • 99.9% uptime SLA • No credit card required for trial
          </p>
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

export default Pricing;
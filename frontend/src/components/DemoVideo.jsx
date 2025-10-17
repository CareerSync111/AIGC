import React, { useState } from 'react';
import { Play, Shield, AlertTriangle } from 'lucide-react';

const DemoVideo = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{
      background: '#000000',
      padding: '160px 7.6923%',
      position: 'relative'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '48px',
          fontWeight: 600,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          color: '#FFFFFF',
          marginBottom: '24px'
        }}>
          See AIGC in Action
        </h2>

        <p style={{
          fontSize: '20px',
          fontWeight: 400,
          lineHeight: 1.5,
          color: 'rgba(255, 255, 255, 0.85)',
          marginBottom: '60px',
          maxWidth: '700px',
          margin: '0 auto 60px'
        }}>
          Watch how AIGC automatically identifies and stops AI data leaks in real-time
        </p>

        {/* Video Placeholder */}
        <div
          onClick={() => setShowModal(true)}
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '900px',
            margin: '0 auto',
            aspectRatio: '16/9',
            background: '#121212',
            border: '2px solid rgba(0, 255, 209, 0.3)',
            borderRadius: '0px',
            cursor: 'pointer',
            overflow: 'hidden',
            transition: 'all 0.4s ease-in-out'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.border = '2px solid #00FFD1';
            e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 255, 209, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.border = '2px solid rgba(0, 255, 209, 0.3)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          {/* Background Pattern */}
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
            backgroundSize: '40px 40px'
          }} />

          {/* Demo Screenshot Mockup */}
          <div style={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            background: 'rgba(255, 0, 0, 0.2)',
            border: '2px solid rgba(255, 0, 0, 0.5)',
            borderRadius: '4px',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <AlertTriangle size={20} style={{ color: '#ff4444' }} />
            <span style={{ color: '#ff4444', fontSize: '14px', fontWeight: 600 }}>
              Confidential Data Detected
            </span>
          </div>

          <div style={{
            position: 'absolute',
            top: '50%',
            right: '10%',
            background: 'rgba(0, 255, 209, 0.2)',
            border: '2px solid #00FFD1',
            borderRadius: '4px',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Shield size={20} style={{ color: '#00FFD1' }} />
            <span style={{ color: '#00FFD1', fontSize: '14px', fontWeight: 600 }}>
              Prompt Blocked
            </span>
          </div>

          {/* Play Button */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100px',
            height: '100px',
            background: 'rgba(0, 255, 209, 0.2)',
            border: '3px solid #00FFD1',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.4s ease-in-out',
            zIndex: 10
          }}>
            <Play size={40} style={{ color: '#00FFD1', marginLeft: '6px' }} />
          </div>

          {/* Overlay Text */}
          <div style={{
            position: 'absolute',
            bottom: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '18px',
            fontWeight: 500,
            color: '#FFFFFF',
            textAlign: 'center'
          }}>
            Watch Demo: Sensitive Prompt Detection
          </div>
        </div>

        {/* Feature Highlights Below Video */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginTop: '60px',
          maxWidth: '900px',
          margin: '60px auto 0'
        }}>
          {[
            { icon: Shield, title: 'Real-time Detection', desc: 'Instant flagging of sensitive data' },
            { icon: AlertTriangle, title: 'Automatic Blocking', desc: 'Prevents data leaks before they happen' },
            { icon: Play, title: '2-Second Response', desc: 'Lightning-fast AI classification' }
          ].map((item, idx) => (
            <div key={idx} style={{
              textAlign: 'center',
              padding: '20px'
            }}>
              <item.icon size={32} style={{ color: '#00FFD1', marginBottom: '16px' }} />
              <h4 style={{ color: '#FFFFFF', fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>
                {item.title}
              </h4>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '16px' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Placeholder */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '40px'
          }}
        >
          <div style={{
            maxWidth: '1200px',
            width: '100%',
            aspectRatio: '16/9',
            background: '#121212',
            border: '2px solid #00FFD1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '24px'
          }}>
            <Play size={80} style={{ color: '#00FFD1' }} />
            <p style={{ color: '#FFFFFF', fontSize: '24px', fontWeight: 500 }}>
              Demo video will be embedded here
            </p>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '16px' }}>
              Click anywhere to close
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemoVideo;
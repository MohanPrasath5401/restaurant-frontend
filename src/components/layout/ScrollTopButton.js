import React, { useEffect, useState } from 'react';

const ScrollTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const style = {
    position: 'fixed',
    bottom: 30,
    right: 30,
    display: visible ? 'block' : 'none',
    background: '#8b0000',
    color: '#fff',
    border: 'none',
    padding: 12,
    borderRadius: '50%',
    fontSize: 18,
    zIndex: 999,
    cursor: 'pointer',
    boxShadow: '0 0 8px rgba(139,0,0,0.7)'
  };

  return (
    <button id="topBtn" aria-label="Scroll to top" onClick={onClick} style={style}>
      <i className="fa fa-arrow-up" />
    </button>
  );
};

export default ScrollTopButton;


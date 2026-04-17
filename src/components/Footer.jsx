import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <p>&copy; {currentYear} Desenvolvido por Demes Ribeiro Machado.</p>
    </footer>
  );
};

export default Footer;
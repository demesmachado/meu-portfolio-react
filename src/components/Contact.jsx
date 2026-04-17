import React from 'react';

const Contact = () => (
  <section id="contato" className="section">
    <div className="contact-box">
      <h2>Vamos construir algo juntos?</h2>
      <p>
        Minha caixa de entrada está sempre aberta para novas experiências.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href="mailto:demes947@gmail.com" className="btn primary">
          Diga Olá
        </a>
        <a 
          href="https://www.instagram.com.br/demesmachado" 
          target="_blank" 
          rel="noreferrer" 
          className="btn primary"
        >
          Instagram
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
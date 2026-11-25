/*
  Author : Mudey Formation
  Website : https://mudey.fr/
  App Name : E-commerce with React.Js
  Created At : 23/11/2026 11:46:43
*/
// import React, { FC, useEffect,Fragment, useState } from 'react';
// import Loading from '../Loading/Loading';
import type { FC } from 'react';
import './Footer.css';


interface FooterProps {
 
}


const Footer : FC<FooterProps> = () =>{

  return (
    <footer className="footer">
      <div className='footer-content-container'>
          
          <div className='footer-content' id='reseaux-sociaux'>
              <h3>Souivez-nous</h3>
              <a href="">Instagram</a>
              <a href="">Facebook</a>
              <a href="">Linked in</a>
          </div>

          <div className="footer-content" id='copyright-info' style={{}}> 
              <p>@ Copyright 2026 - ÉLÉGANCE MODE</p>
          </div>
      </div>
    </footer>
  );
}

export default Footer;


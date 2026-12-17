/**
 * Service Card Component
 * From Uiverse.io by Smit-Prajapati - https://uiverse.io/Smit-Prajapati/smart-liger-5
 * MIT License, Copyright (c) Smit-Prajapati
 * 
 * Adapted for HY TECH MEDIA HUB Services Section
 * React/TypeScript with scoped CSS
 */

import React from 'react';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  socialLinks?: {
    instagram?: string;
    twitter?: string;
    discord?: string;
  };
  onViewMore?: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  socialLinks,
  onViewMore,
}) => {
  return (
    <div className={styles.srvParent}>
      <div className={styles.srvCard}>
        <div className={styles.srvLogo}>
          <span className={`${styles.srvCircle} ${styles.srvCircle1}`}></span>
          <span className={`${styles.srvCircle} ${styles.srvCircle2}`}></span>
          <span className={`${styles.srvCircle} ${styles.srvCircle3}`}></span>
          <span className={`${styles.srvCircle} ${styles.srvCircle4}`}></span>
          <span className={`${styles.srvCircle} ${styles.srvCircle5}`}>
            {icon ? (
              icon
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29.667 31.69" className={styles.srvSvg}>
                <path d="M12.827,1.628A1.561,1.561,0,0,1,14.31,0h2.964a1.561,1.561,0,0,1,1.483,1.628v11.9a9.252,9.252,0,0,1-2.432,6.852q-2.432,2.409-6.963,2.409T2.4,20.452Q0,18.094,0,13.669V1.628A1.561,1.561,0,0,1,1.483,0h2.98A1.561,1.561,0,0,1,5.947,1.628V13.191a5.635,5.635,0,0,0,.85,3.451,3.153,3.153,0,0,0,2.632,1.094,3.032,3.032,0,0,0,2.582-1.076,5.836,5.836,0,0,0,.816-3.486Z" transform="translate(0 0)"></path>
              </svg>
            )}
          </span>
        </div>
        <div className={styles.srvGlass}></div>
        <div className={styles.srvContent}>
          <span className={styles.srvTitle}>{title}</span>
          <span className={styles.srvText}>{description}</span>
        </div>
        <div className={styles.srvBottom}>
          <div className={styles.srvSocialButtonsContainer}>
            {socialLinks?.instagram && (
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className={`${styles.srvSocialButton} ${styles.srvSocialButton1}`}>
                <svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" className={styles.srvSvg}>
                  <path d="M 9.9980469 3 C 6.1390469 3 3 6.1419531 3 10.001953 L 3 20.001953 C 3 23.860953 6.1419531 27 10.001953 27 L 20.001953 27 C 23.860953 27 27 23.858047 27 19.998047 L 27 9.9980469 C 27 6.1390469 23.858047 3 19.998047 3 L 9.9980469 3 z M 22 7 C 22.552 7 23 7.448 23 8 C 23 8.552 22.552 9 22 9 C 21.448 9 21 8.552 21 8 C 21 7.448 21.448 7 22 7 z M 15 9 C 18.309 9 21 11.691 21 15 C 21 18.309 18.309 21 15 21 C 11.691 21 9 18.309 9 15 C 9 11.691 11.691 9 15 9 z M 15 11 A 4 4 0 0 0 11 15 A 4 4 0 0 0 15 19 A 4 4 0 0 0 19 15 A 4 4 0 0 0 15 11 z"></path>
                </svg>
              </a>
            )}
          </div>
          <div className={styles.srvViewMore}>
            <button className={styles.srvViewMoreButton} onClick={onViewMore}>
              View more
            </button>
            <svg className={styles.srvSvg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;

/**
 * Social Link Button Component
 * From Uiverse.io by htwarriors108 - https://uiverse.io/htwarriors108/spicy-bird-33
 * MIT License, Copyright (c) htwarriors108 (HT WARRIORS)
 * 
 * Adapted for HY TECH MEDIA HUB
 * React/TypeScript with scoped styling
 */

import React from 'react';
import styles from './SocialLinkButton.module.css';

interface SocialLinkButtonProps {
  platform: 'facebook' | 'instagram' | 'linkedin' | 'whatsapp';
  href: string;
  size?: 'small' | 'medium' | 'large';
  ariaLabel?: string;
}

const SocialLinkButton: React.FC<SocialLinkButtonProps> = ({
  platform,
  href,
  size = 'medium',
  ariaLabel,
}) => {
  const getSVG = () => {
    switch (platform) {
      case 'facebook':
        return (
          <svg viewBox="0 0 16 16" fill="currentColor" id="social-facebook" className={styles.socialSvg}>
            <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"></path>
          </svg>
        );
      case 'instagram':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" id="social-instagram" className={styles.socialSvg}>
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"></path>
          </svg>
        );
      case 'linkedin':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" id="social-linkedin" className={styles.socialSvg}>
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.805 0-9.72h3.554v1.378c.429-.661 1.196-1.6 2.905-1.6 2.122 0 3.714 1.388 3.714 4.372v5.57zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.958-1.71 1.187 0 1.914.755 1.939 1.71 0 .951-.752 1.71-1.982 1.71zm1.581 11.597H3.714V9.632h3.204v10.82zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
          </svg>
        );
      case 'whatsapp':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" id="social-whatsapp" className={styles.socialSvg}>
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.773 1.149c-1.468.776-2.753 1.863-3.68 3.173-1.808 2.546-2.161 6.172-.95 9.282 1.211 3.11 4.111 5.413 7.512 5.413h.006c2.905 0 5.783-1.149 7.933-3.209 2.15-2.06 3.33-4.818 3.33-7.763 0-5.37-4.362-9.737-9.735-9.737zm7.773 19.287c-3.639 2.286-8.549 2.878-12.993 1.603-4.444-1.274-7.983-4.609-9.183-8.869C.908 5.896.956 1.738 2.961.5h.001c.396-.25.772-.156 1.082.11 1.616 1.389 3.195 3.1 4.57 4.747 1.374 1.648 2.398 3.597 2.943 5.618.273.996.396 2.015.374 3.038-.022 1.023-.134 2.038-.332 3.028-1.088 5.465-5.942 9.584-11.609 9.584-.793 0-1.573-.074-2.33-.22.566-.882 1.248-1.73 2.044-2.5 2.148-2.063 5.025-3.209 7.933-3.209 1.44 0 2.86.273 4.213.808.566.221 1.137.464 1.698.73.564.267 1.12.566 1.653.892 2.95-1.898 5.088-4.86 5.753-8.368.17-.883.255-1.78.255-2.68 0-1.439-.29-2.888-.88-4.254-.59-1.366-1.483-2.595-2.619-3.57-.376-.308-.762-.601-1.159-.878 1.566-1.566 3.287-2.902 5.145-4.001.74-.45 1.397-1.04 1.95-1.74.552-.7.996-1.515 1.321-2.413z"></path>
          </svg>
        );
      default:
        return null;
    }
  };

  const getColorClass = () => {
    switch (platform) {
      case 'facebook':
        return styles.colorFacebook;
      case 'instagram':
        return styles.colorInstagram;
      case 'linkedin':
        return styles.colorLinkedin;
      case 'whatsapp':
        return styles.colorWhatsapp;
      default:
        return '';
    }
  };

  const getSizeClass = () => {
    switch (size) {
      case 'small':
        return styles.sizeSmall;
      case 'large':
        return styles.sizeLarge;
      case 'medium':
      default:
        return styles.sizeMedium;
    }
  };

  return (
    <button className={styles.socialButton}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.socialLink} ${getColorClass()} ${getSizeClass()}`}
        aria-label={ariaLabel || `Visit our ${platform}`}
      >
        {getSVG()}
      </a>
    </button>
  );
};

export default SocialLinkButton;

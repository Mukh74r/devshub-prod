'use client';

import React, { useEffect } from 'react';
import Script from 'next/script';

export const KofiWidget: React.FC = () => {
  return (
    <Script
      src="https://storage.ko-fi.com/cdn/widget/Widget_2.js"
      strategy="lazyOnload"
      id="kofi-widget-script"
      onLoad={() => {
        try {
          // @ts-ignore
          if (typeof window !== 'undefined' && window.kofiwidget2) {
            // @ts-ignore
            window.kofiwidget2.init('Support me on Ko-fi', '#72a4f2', 'Q6U6253YC2');
            // @ts-ignore
            window.kofiwidget2.draw();
          }
        } catch (e) {
          console.warn('Ko-fi widget initialization:', e);
        }
      }}
    />
  );
};

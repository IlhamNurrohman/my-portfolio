'use client';

import React from 'react';
import { FloatButton } from 'antd';
import { UpOutlined } from '@ant-design/icons';
import { usePathname } from 'next/navigation';

export default function ScrollToTop() {
  const pathname = usePathname();

  if (pathname.startsWith('/resume')) return null;

  return (
    <FloatButton.BackTop 
      className="portfolio-scroll-to-top"
      icon={<UpOutlined />} 
      type="primary" 
      style={{ right: 24, bottom: 24 }}
    />
  );
}

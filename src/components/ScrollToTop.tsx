'use client';

import React from 'react';
import { FloatButton } from 'antd';
import { UpOutlined } from '@ant-design/icons';

export default function ScrollToTop() {
  return (
    <FloatButton.BackTop 
      icon={<UpOutlined />} 
      type="primary" 
      style={{ right: 24, bottom: 24 }}
    />
  );
}

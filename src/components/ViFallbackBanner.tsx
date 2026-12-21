import React from 'react';
import {VI_FALLBACK_BANNER_TEXT} from '../theme/viFallback';

export default function ViFallbackBanner() {
  return (
    <div className="vi-fallback-banner" role="note">
      <strong>{VI_FALLBACK_BANNER_TEXT}.</strong> Nội dung bên dưới hiển thị bằng tiếng Anh.
    </div>
  );
}

import React, {type ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import OriginalDocItemContent from '@theme-original/DocItem/Content';

export default function DocItemContent({children}: {children: ReactNode}) {
  const {i18n} = useDocusaurusContext();
  const {metadata} = useDoc();
  const showFallbackBanner = i18n.currentLocale === 'vi' && !metadata.source.includes('/i18n/');
  return (
    <>
      {showFallbackBanner && (
        <div className="vi-fallback-banner" role="note">
          <strong>Trang này chưa có bản tiếng Việt.</strong> Nội dung bên dưới hiển thị bằng tiếng Anh.
        </div>
      )}
      <OriginalDocItemContent>{children}</OriginalDocItemContent>
    </>
  );
}

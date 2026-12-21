import React, {type ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import OriginalDocItemContent from '@theme-original/DocItem/Content';
import ViFallbackBanner from '../../../components/ViFallbackBanner';
import {shouldShowViFallbackBanner} from '../../viFallback';

export default function DocItemContent({children}: {children: ReactNode}) {
  const {i18n} = useDocusaurusContext();
  const {metadata} = useDoc();
  const showFallbackBanner = shouldShowViFallbackBanner(i18n.currentLocale, metadata.source);
  return (
    <>
      {showFallbackBanner && <ViFallbackBanner />}
      <OriginalDocItemContent>{children}</OriginalDocItemContent>
    </>
  );
}

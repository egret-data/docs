import React, {type ComponentProps} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import OriginalDocCategoryGeneratedIndexPage from '@theme-original/DocCategoryGeneratedIndexPage';
import ViFallbackBanner from '../../components/ViFallbackBanner';
import {shouldShowViFallbackBanner} from '../viFallback';

export default function DocCategoryGeneratedIndexPage(
  props: ComponentProps<typeof OriginalDocCategoryGeneratedIndexPage>,
) {
  const {i18n} = useDocusaurusContext();
  return (
    <>
      {shouldShowViFallbackBanner(i18n.currentLocale) && <ViFallbackBanner />}
      <OriginalDocCategoryGeneratedIndexPage {...props} />
    </>
  );
}

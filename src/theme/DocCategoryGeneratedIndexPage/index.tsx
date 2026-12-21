import React, {type ComponentProps} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import OriginalDocCategoryGeneratedIndexPage from '@theme-original/DocCategoryGeneratedIndexPage';
import ViFallbackBanner from '../../components/ViFallbackBanner';
import {shouldShowViFallbackBanner} from '../viFallback';

export default function DocCategoryGeneratedIndexPage(
  props: ComponentProps<typeof OriginalDocCategoryGeneratedIndexPage>,
) {
  const {i18n} = useDocusaurusContext();
  const {categoryGeneratedIndex} = props;
  return (
    <>
      {shouldShowViFallbackBanner(i18n.currentLocale, undefined, categoryGeneratedIndex.title) && <ViFallbackBanner />}
      <OriginalDocCategoryGeneratedIndexPage {...props} />
    </>
  );
}

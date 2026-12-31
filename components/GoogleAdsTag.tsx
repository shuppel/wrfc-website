import { GOOGLE_ADS } from '@/data/google-ads';

/** Loads on every page so Google can remember which ad a visitor arrived from. */
export default function GoogleAdsTag() {
  const { tagId } = GOOGLE_ADS;
  if (!tagId) return null;

  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${tagId}');`,
        }}
      />
    </>
  );
}

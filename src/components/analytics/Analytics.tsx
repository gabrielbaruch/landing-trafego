import Script from "next/script";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { siteConfig } from "@/config/site";

/**
 * Carrega GA4, GTM e Meta Pixel somente quando os IDs estão configurados.
 * Dica: se usar o GTM, você pode configurar GA4 e Pixel dentro dele e deixar os outros IDs vazios.
 */
export function Analytics() {
  const { ga4Id, gtmId, metaPixelId } = siteConfig.analytics;
  return (
    <>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      {ga4Id && <GoogleAnalytics gaId={ga4Id} />}
      {metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${metaPixelId.replace(/[^0-9]/g, "")}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}

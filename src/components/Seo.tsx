import { Helmet } from "react-helmet-async";
import { seoTags, type SeoInput } from "@/lib/seo";

/** Sets the page title and its single set of description, canonical, og:* and twitter:* tags. */
const Seo = (props: SeoInput) => (
  <Helmet>
    <title>{props.title}</title>
    {seoTags(props).map(({ tag, attrs }) =>
      tag === "meta" ? <meta key={attrs.name ?? attrs.property} {...attrs} /> : <link key={attrs.rel} {...attrs} />,
    )}
  </Helmet>
);

export default Seo;

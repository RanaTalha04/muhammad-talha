import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "@/data/site";

declare global {
  interface Window {
    goatcounter?: { count?: (opts: { path: string }) => void; no_onload?: boolean };
  }
}

const SCRIPT_ID = "goatcounter-script";

/**
 * Counts page views with GoatCounter when `site.goatcounterCode` is set.
 * The script's automatic count is turned off so each route change in this
 * single-page app is counted exactly once, here.
 */
const Analytics = () => {
  const { pathname } = useLocation();
  const code = site.goatcounterCode.trim();

  useEffect(() => {
    if (!code || import.meta.env.DEV) return;

    const count = () => window.goatcounter?.count?.({ path: pathname });

    if (document.getElementById(SCRIPT_ID)) {
      count();
      return;
    }

    window.goatcounter = { no_onload: true };
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    script.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
    script.addEventListener("load", count);
    document.body.appendChild(script);
  }, [code, pathname]);

  return null;
};

export default Analytics;

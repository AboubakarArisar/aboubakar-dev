import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const measurementId = "G-DSFY6LQH7Z";
const preferenceKey = "portfolio-analytics";
type Choice = "accepted" | "declined" | null;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    "ga-disable-G-DSFY6LQH7Z"?: boolean;
  }
}

export default function Analytics() {
  const { pathname } = useLocation();
  const lastPage = useRef<string | null>(null);
  const [choice, setChoice] = useState<Choice>(() => {
    try {
      const saved = localStorage.getItem(preferenceKey);
      return saved === "accepted" || saved === "declined" ? saved : null;
    } catch (error) {
      console.warn("Analytics preference could not be read.", error);
      return null;
    }
  });
  const [open, setOpen] = useState(choice === null);

  useEffect(() => {
    // Preview and local visits must not pollute production reports.
    if (!["www.aboubakarisar.tech", "aboubakarisar.tech"].includes(location.hostname)) return;
    window["ga-disable-G-DSFY6LQH7Z"] = choice !== "accepted";
    if (choice !== "accepted") {
      lastPage.current = null;
      return;
    }
    if (!window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        // Google's queue uses the arguments object for commands.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", measurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.append(script);
    }
    if (lastPage.current === pathname) return;
    const page = `${location.origin}${pathname}`;
    window.gtag("set", "page_location", page);
    window.gtag("event", "page_view", {
      page_title: document.title,
      page_location: page,
      page_referrer: lastPage.current ? `${location.origin}${lastPage.current}` : document.referrer.split(/[?#]/)[0],
    });
    lastPage.current = pathname;
  }, [choice, pathname]);

  const choose = (value: Exclude<Choice, null>) => {
    window["ga-disable-G-DSFY6LQH7Z"] = value !== "accepted";
    try {
      localStorage.setItem(preferenceKey, value);
    } catch (error) {
      console.warn("Analytics preference applies to this visit but could not be saved.", error);
    }
    setChoice(value);
    setOpen(false);
  };

  return (
    <div className="analytics-preferences wrap">
      <button type="button" className="link" aria-expanded={open} onClick={() => setOpen(!open)}>Analytics preferences</button>
      {open && <section className="analytics-notice" aria-label="Analytics preferences">
        <p>This portfolio uses optional Google Analytics cookies to measure visits, page views and interactions. Google processes usage and device information. Tracking starts only if you accept; you can turn it off here anytime. Contact: <a href="mailto:aboubakar.dev@gmail.com">aboubakar.dev@gmail.com</a>.</p>
        <a className="link" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses this data ↗</a>
        <div className="analytics-actions">
          <button type="button" className="button" onClick={() => choose("accepted")}>Accept analytics</button>
          <button type="button" className="button" onClick={() => choose("declined")}>Decline analytics</button>
        </div>
      </section>}
    </div>
  );
}

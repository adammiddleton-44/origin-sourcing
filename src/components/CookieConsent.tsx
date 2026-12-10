import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

const COOKIE_CONSENT_KEY = "cookie-consent";
const OPEN_COOKIE_SETTINGS_EVENT = "open-cookie-settings";

declare global {
  interface Window {
    loadAnalytics?: () => void;
  }
}

function readConsent(): string | null {
  try {
    return localStorage.getItem(COOKIE_CONSENT_KEY);
  } catch {
    return null;
  }
}

function saveConsent(value: "accepted" | "declined") {
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Storage unavailable (e.g. blocked): the choice applies to this page view only
  }
}

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (!readConsent()) {
      // Small delay for smoother UX
      timer = setTimeout(() => setShowBanner(true), 500);
    }

    const openSettings = () => setShowBanner(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    };
  }, []);

  const handleAccept = () => {
    saveConsent("accepted");
    setShowBanner(false);
    window.loadAnalytics?.();
  };

  const handleDecline = () => {
    const wasAccepted = readConsent() === "accepted";
    saveConsent("declined");
    setShowBanner(false);
    if (wasAccepted) {
      // Analytics scripts are already running on this page: reload so they stop
      window.location.reload();
    }
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-fade-in">
      <div className="max-w-4xl mx-auto bg-card/95 backdrop-blur-sm border border-border rounded-lg shadow-lg p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-start gap-3 flex-1">
            <Cookie className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="text-sm text-muted-foreground">
              <p>
                We'd like to use analytics cookies from Google Analytics and Apollo to see how our website is used and which companies visit.
                They only load if you click Accept. You can change your mind any time with Cookie settings at the bottom of the page.
                Read more in our{" "}
                <Link to="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>.
              </p>
            </div>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Button variant="outline" size="sm" className="min-w-24" onClick={handleDecline}>
              Decline
            </Button>
            <Button variant="outline" size="sm" className="min-w-24" onClick={handleAccept}>
              Accept
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

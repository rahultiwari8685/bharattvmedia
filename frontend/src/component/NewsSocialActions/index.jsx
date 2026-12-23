
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaWhatsapp,
  FaTelegramPlane,
  FaLink,
  FaExternalLinkAlt,
} from "react-icons/fa";

import "./NewsSocialActions.css";

const API = "https://api.hindustantvlive.com";

/* Validate Social Media URLs */

const validateSocialUrl = (value, domains) => {
  if (!value) return null;

  try {
    const url = new URL(value);

    const validDomain = domains.some(
      (domain) =>
        url.hostname === domain ||
        url.hostname.endsWith(`.${domain}`)
    );

    if (
      url.protocol !== "https:" ||
      !validDomain
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
};

const NewsSocialActions = ({
  title = "",
  siteSettings,
  showShare = true,
}) => {
  const location = useLocation();

  const [settings, setSettings] = useState(null);
  const [copyMessage, setCopyMessage] = useState("");

  /* Fetch Site Settings */

  useEffect(() => {
    if (siteSettings) return;

    const controller = new AbortController();

    const fetchSettings = async () => {
      try {
        const res = await fetch(
          `${API}/api/site-settings`,
          {
            signal: controller.signal,
          }
        );

        if (!res.ok) {
          throw new Error("Unable to fetch site settings");
        }

        const result = await res.json();

        if (result.success && result.data) {
          setSettings(result.data);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Social settings error:", error);
        }
      }
    };

    fetchSettings();

    return () => controller.abort();
  }, [siteSettings]);

  const data = siteSettings || settings;

  const siteName =
    data?.siteName || "Hindustan TV Live";

  /* Current Article URL */

  const articleUrl = new URL(
    location.pathname,
    window.location.origin
  ).href;

  const encodedUrl = encodeURIComponent(articleUrl);

  const encodedTitle = encodeURIComponent(title);

  /* Article Sharing Links */

  const shareLinks = [
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      className: "whatsapp",
      url: `https://wa.me/?text=${encodeURIComponent(
        `${title ? title + "\n" : ""}${articleUrl}`
      )}`,
    },
    {
      name: "Facebook",
      icon: FaFacebookF,
      className: "facebook",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: "X",
      icon: FaTwitter,
      className: "twitter",
      url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    },
    {
      name: "Telegram",
      icon: FaTelegramPlane,
      className: "telegram",
      url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    },
  ];

  /* Dynamic Follow Links */

  const followLinks = [
    {
      name: "Facebook",
      icon: FaFacebookF,
      className: "facebook",
      url: validateSocialUrl(data?.facebook, [
        "facebook.com",
      ]),
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      className: "instagram",
      url: validateSocialUrl(data?.instagram, [
        "instagram.com",
      ]),
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      className: "youtube",
      url: validateSocialUrl(data?.youtube, [
        "youtube.com",
      ]),
    },
    {
      name: "X (Twitter)",
      icon: FaTwitter,
      className: "twitter",
      url: validateSocialUrl(data?.twitter, [
        "x.com",
        "twitter.com",
      ]),
    },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      className: "linkedin",
      url: validateSocialUrl(data?.linkedin, [
        "linkedin.com",
      ]),
    },
  ].filter((item) => item.url);

  /* Copy Article Link */

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);

      setCopyMessage("News link copied successfully!");
    } catch {
      setCopyMessage(
        "Unable to copy. Please copy the URL from your browser."
      );
    }
  };

  useEffect(() => {
    setCopyMessage("");
  }, [articleUrl]);

  useEffect(() => {
    if (!copyMessage) return;

    const timer = setTimeout(() => {
      setCopyMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [copyMessage]);

  return (
    <section className="news-social-actions">

      {/* Share News */}

      {showShare && (
  <div className="news-share-section">
        <h4 className="news-social-title">
          Share this news
        </h4>

        <div className="news-share-buttons">
          {shareLinks.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`news-share-btn ${item.className}`}
                aria-label={`Share on ${item.name}`}
              >
                <Icon />
                <span>{item.name}</span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={handleCopy}
            className="news-share-btn copy-link"
          >
            <FaLink />
            <span>Copy Link</span>
          </button>
        </div>

        {copyMessage && (
          <p
            className="news-copy-message"
            role="status"
          >
            {copyMessage}
          </p>
        )}
      </div>

    )}


      {followLinks.length > 0 && (
        <div className="news-follow-section">

          <h4 className="news-social-title">
            Follow {siteName}
          </h4>

          <p className="news-follow-description">
            Stay connected for the latest news,
            exclusive reports and breaking updates.
          </p>

          <div className="news-follow-grid">
            {followLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`news-follow-btn ${item.className}`}
                  aria-label={`Follow us on ${item.name}`}
                >
                  <Icon className="follow-platform-icon" />

                  <span>{item.name}</span>

                  <FaExternalLinkAlt className="follow-arrow" />
                </a>
              );
            })}
          </div>

        </div>
      )}

    </section>
  );
};

export default NewsSocialActions;

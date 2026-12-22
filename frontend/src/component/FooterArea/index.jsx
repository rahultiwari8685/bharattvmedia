
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import FooterCopyright from "../FooterCopyright";
import FooterNewsCategories from "../FooterNewsCategories";
import FontAwesome from "../uiStyle/FontAwesome";

import "./FooterArea.css";

const API_URL = "https://api.hindustantvlive.com";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Contact Us", path: "/contact" },
  { name: "Career", path: "/career" },
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms & Conditions", path: "/terms-and-conditions" },
];

const getValidUrl = (value) => {
  if (!value) return null;

  try {
    const url = new URL(value);

    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
};

const getImageUrl = (image) => {
  if (!image) return null;

  if (/^https?:\/\//i.test(image)) {
    return getValidUrl(image);
  }

  if (image.startsWith("/uploads/")) {
    return `${API_URL}${image}`;
  }

  if (image.startsWith("uploads/")) {
    return `${API_URL}/${image}`;
  }

  return `${API_URL}/uploads/images/${encodeURIComponent(image)}`;
};

const FooterArea = ({ className, onSubscribe }) => {
  const [siteSetting, setSiteSetting] = useState(null);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [subscribeError, setSubscribeError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const getSiteSetting = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/site-settings`,
          {
            signal: controller.signal,
          }
        );

        if (!res.ok) {
          throw new Error("Unable to fetch site settings");
        }

        const result = await res.json();

        if (result.success) {
          setSiteSetting(result.data);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Footer settings error:", error);
        }
      }
    };

    getSiteSetting();

    return () => controller.abort();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!email.trim() || !onSubscribe || submitting) {
      return;
    }

    try {
      setSubmitting(true);
      setMessage("");
      setSubscribeError(false);

      await onSubscribe(email.trim());

      setMessage("Thank you for subscribing!");
      setEmail("");
    } catch {
      setSubscribeError(true);
      setMessage("Unable to subscribe. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const siteName =
    siteSetting?.siteName || "Hindustan TV Live";

  const footerLogo = getImageUrl(
    siteSetting?.footerLogo || siteSetting?.headerLogo
  );

  const socialLinks = [
    {
      name: "Facebook",
      icon: "facebook-f",
      url: getValidUrl(siteSetting?.facebook),
      className: "facebook",
    },
    {
      name: "Twitter",
      icon: "twitter",
      url: getValidUrl(siteSetting?.twitter),
      className: "twitter",
    },
    {
      name: "YouTube",
      icon: "youtube-play",
      url: getValidUrl(siteSetting?.youtube),
      className: "youtube",
    },
    {
      name: "Instagram",
      icon: "instagram",
      url: getValidUrl(siteSetting?.instagram),
      className: "instagram",
    },
  ].filter((item) => item.url);

  return (
    <footer
      className={`footer footer_area1 professional-footer ${
        className || ""
      }`}
    >
      <div className="container">
        <div className="professional-footer-main">
          <div className="row">

            {/* Brand Information */}
            <div className="col-lg-4 col-md-6">
              <div className="professional-footer-widget">

                <Link
                  to="/"
                  className="professional-footer-logo"
                  aria-label={siteName}
                >
                  {footerLogo ? (
                    <img
                      src={footerLogo}
                      alt={siteName}
                      loading="lazy"
                    />
                  ) : (
                    <span className="footer-brand-name">
                      {siteName}
                    </span>
                  )}
                </Link>

                <p className="footer-description">
                  Stay informed with the latest news, breaking
                  updates, politics, business, entertainment,
                  sports and stories that matter to you.
                </p>

                {/* Social Media */}
                {socialLinks.length > 0 && (
                  <>
                    <h5 className="footer-social-heading">
                      Follow Us
                    </h5>

                    <ul className="professional-social-links">
                      {socialLinks.map((social) => (
                        <li key={social.name}>
                          <a
                            href={social.url}
                            className={social.className}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.name}
                            title={social.name}
                          >
                            <FontAwesome name={social.icon} />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

              </div>
            </div>

            {/* News Categories */}
            <div className="col-lg-3 col-md-6 col-6">
              <div className="professional-footer-widget footer-categories">
                <FooterNewsCategories />
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6 col-6">
              <div className="professional-footer-widget">

                <h4 className="professional-footer-title">
                  Quick Links
                </h4>

                <ul className="professional-footer-links">
                  {quickLinks.map((item) => (
                    <li key={item.path}>
                      <Link to={item.path}>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>

              </div>
            </div>

            {/* Stay Connected */}
            <div className="col-lg-3 col-md-6">
              <div className="professional-footer-widget">

                <h4 className="professional-footer-title">
                  Stay Connected
                </h4>

                {onSubscribe ? (
                  <>
                    <p className="footer-description">
                      Subscribe to receive the latest news
                      and important updates.
                    </p>

                    <form
                      className="professional-newsletter"
                      onSubmit={submitHandler}
                    >
                      <input
                        type="email"
                        placeholder="Enter your email"
                        aria-label="Email address"
                        value={email}
                        onChange={(e) =>
                          setEmail(e.target.value)
                        }
                        required
                      />

                      <button
                        type="submit"
                        disabled={submitting}
                      >
                        {submitting
                          ? "Subscribing..."
                          : "Subscribe"}
                      </button>
                    </form>

                    {message && (
                      <p
                        role="status"
                        className={`newsletter-message ${
                          subscribeError ? "error" : ""
                        }`}
                      >
                        {message}
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <p className="footer-description">
                      Follow Hindustan TV Live for the latest
                      headlines, exclusive reports and breaking
                      news updates.
                    </p>

                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-connect-link"
                      >
                        <FontAwesome name={social.icon} />
                        <span>{social.name}</span>
                        <FontAwesome name="angle-right" />
                      </a>
                    ))}
                  </>
                )}

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="professional-footer-bottom">
        <FooterCopyright />
      </div>
    </footer>
  );
};

FooterArea.propTypes = {
  className: PropTypes.string,
  onSubscribe: PropTypes.func,
};

export default FooterArea;

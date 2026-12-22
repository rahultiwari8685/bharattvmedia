
import React from "react";

const FooterCopyright = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="copyright footer-copyright">
      <div className="container">
        <div className="row align-items-center">

          {/* Copyright Information */}

          <div className="col-lg-6 col-md-6 col-12">
            <p className="copyright-text">
              &copy; {currentYear}{" "}
              <strong>Hindustan TV Live</strong>.
              All Rights Reserved.
            </p>
          </div>

          {/* Developer Credit */}

          <div className="col-lg-6 col-md-6 col-12">
            <p className="developer-credit">
              Designed &amp; Developed by{" "}
              <a
                href="https://techaiindia.com/"
                target="_blank"
                rel="noopener noreferrer"
                title="TechAiIndia"
              >
                TechAiIndia
              </a>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FooterCopyright;

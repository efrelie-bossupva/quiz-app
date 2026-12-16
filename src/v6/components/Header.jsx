import React from 'react';

export default function Header({ onLogoClick }) {
  return (
    <header className="v6-header">
      <div className="v6-header__inner">
        <a
          className="v6-brand"
          href="https://smarttoolsconstructionacademy.com/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={
            onLogoClick
              ? (e) => {
                  e.preventDefault();
                  onLogoClick();
                }
              : undefined
          }
        >
          <img
            className="v6-brand__logo"
            src={`${import.meta.env.BASE_URL}smarttools-logo.png`}
            alt="Smart Tools Construction Academy"
          />
          <div className="v6-brand__text">
            <span className="v6-brand__name">Smart Tools</span>
            <span className="v6-brand__academy">Construction Academy</span>
            <span className="v6-brand__tagline">TRAINING • TOOLS • DIY</span>
          </div>
        </a>
      </div>
    </header>
  );
}

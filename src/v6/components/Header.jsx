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
          STCA
          <small>SMART TOOLS CONSTRUCTION ACADEMY</small>
        </a>
      </div>
    </header>
  );
}

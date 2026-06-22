import React from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Categories", href: "#categories" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar__brand" href="#home" aria-label="ZS前沿设计首页">
        <span>ZS</span>
        <small>Frontier Design</small>
      </a>
      <nav className="navbar__links" aria-label="主导航">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="navbar__contact" href="#contact">
        联系合作
      </a>
    </header>
  );
}

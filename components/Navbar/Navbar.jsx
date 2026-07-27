"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./Navbar.css";

import Image from "next/image";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaSearch,
  FaRegUser,
  FaRegHeart,
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";

const navLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Products",
    href: "/products",
  },
  {
    label: "Personal Care",
    href: "/products?mainCategory=Personal+Care",
    dropdown: [
      { label: "Body Care", href: "/products?mainCategory=Personal+Care&subCategory=Body+Care" },
      { label: "Men's Grooming", href: "/products?mainCategory=Personal+Care&subCategory=Men%27s+Grooming" },
      { label: "Oral Care", href: "/products?mainCategory=Personal+Care&subCategory=Oral+Care" },
      { label: "Hair Care", href: "/products?mainCategory=Personal+Care&subCategory=Hair+Care" },
    ],
  },
  {
    label: "Health & Wellness",
    href: "/products?mainCategory=Health+%26+Wellness",
    dropdown: [
      { label: "Pro Heart", href: "/products?mainCategory=Health+%26+Wellness&subCategory=Pro+Heart" },
      { label: "Detox & Rejuvenation", href: "/products?mainCategory=Health+%26+Wellness&subCategory=Detox+%26+Rejuvenation" },
      { label: "Women's Health", href: "/products?mainCategory=Health+%26+Wellness&subCategory=Women%27s+Health" },
      { label: "Immunity Booster", href: "/products?mainCategory=Health+%26+Wellness&subCategory=Immunity+Booster" },
      { label: "Fitness & Diet", href: "/products?mainCategory=Health+%26+Wellness&subCategory=Fitness+%26+Diet" },
      { label: "Ayurvedic Products", href: "/products?mainCategory=Health+%26+Wellness&subCategory=Ayurvedic+Products" },
      { label: "Joints & Bones Health", href: "/products?mainCategory=Health+%26+Wellness&subCategory=Joints+%26+Bones+Health" },
      { label: "Weight Management", href: "/products?mainCategory=Health+%26+Wellness&subCategory=Weight+Management" },
      { label: "Multi Vitamins", href: "/products?mainCategory=Health+%26+Wellness&subCategory=Multi+Vitamins" },
      { label: "Glycemic Health", href: "/products?mainCategory=Health+%26+Wellness&subCategory=Glycemic+Health" },
    ],
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const scroll = () => {
      setSticky(window.scrollY > 30);
    };

    window.addEventListener("scroll", scroll);

    return () => window.removeEventListener("scroll", scroll);
  }, []);

  return (
    <>
      <header className={`navbar-wrapper ${sticky ? "sticky" : ""}`}>

        {/* ---------- TOP BAR ---------- */}

        <div className="topbar">

          <div className="container topbar-content">

            <div className="top-left">

              <span>
                <FaPhoneAlt />
                (+91) 9789350730
              </span>

              <span className="divider"></span>

              <span>
                <FaEnvelope />
                rosengo2012@gmail.com
              </span>

            </div>

            <div className="top-right">

              {/* <div className="dropdown-item">
                United States (USD $)
                <FaChevronDown />
              </div> */}

              <span className="divider"></span>

              <div className="dropdown-item">
                <a href="https://www.myvestige.com/" target="block">
                  Vestige Network Marketing
                  {/* <FaChevronDown /> */}
                </a>
              </div>

            </div>

          </div>

        </div>

        {/* ---------- MAIN NAVBAR ---------- */}

        <nav className="custom-navbar">

          <div className="container nav-content">

            {/* Logo */}

            <Link href="/" className="logo">

              {/* <Image
                src="/images/Selvi-Logo1.png"
                alt="Selvi Logo"
                width={40}
                height={40}
              /> */}

              <span>M.W.SELVI</span>

            </Link>

            {/* Desktop Menu */}

            <ul className="nav-menu">

              {navLinks.map((item) => (

                <li
                  key={item.label}
                  onMouseEnter={() => setDropdown(item.label)}
                  onMouseLeave={() => setDropdown(null)}
                >

                  <Link href={item.href}>

                    {item.label}

                    {item.dropdown && <FaChevronDown className="arrow" />}

                  </Link>

                  {item.dropdown && dropdown === item.label && (

                    <ul className="nav-dropdown">

                      {item.dropdown.map((sub, idx) => {
                        const isObj = typeof sub === "object";
                        const subLabel = isObj ? sub.label : sub;
                        const subHref = isObj ? sub.href : "#";
                        return (
                          <li key={idx}>
                            <Link href={subHref}>{subLabel}</Link>
                          </li>
                        );
                      })}

                    </ul>

                  )}

                </li>

              ))}

            </ul>

            {/* Icons */}

            <div className="nav-icons">

              {/* <FaSearch /> */}
              <img className="nav-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7afKMPEMoTQK_I1jHqCL39XytjtD4hSVc_l5nLu8ZyA&s=10" alt="User" />


              <span className="divider vertical"></span>

              {/* <FaRegUser /> */}
              <img className="nav-img" src="https://cdn-icons-png.flaticon.com/128/4401/4401470.png" alt="User" />
              <img className="nav-img" src="https://cdn-icons-png.flaticon.com/128/15707/15707820.png" alt="User" />
              <img className="nav-img mail-mobile" src="https://cdn-icons-png.flaticon.com/128/15047/15047587.png" alt="User" />

              {/* <div className="icon-badge">

                <FaRegHeart />

                <span>2</span>

              </div> */}

              {/* <div className="icon-badge">

                <FaShoppingBag />

                <span>0</span>

              </div> */}

              <button
                className="mobile-toggle"
                onClick={() => setMobileOpen(true)}
              >
                <FaBars />
              </button>

            </div>

          </div>

        </nav>

      </header>

      {/* ---------- MOBILE MENU ---------- */}

      <div className={`mobile-menu ${mobileOpen ? "active" : ""}`}>

        <button
          className="close-btn"
          onClick={() => setMobileOpen(false)}
        >
          <FaTimes />
        </button>

        <ul>

          {navLinks.map((item) => (

            <li key={item.label} className="mobile-nav-item">

              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>

              {item.dropdown && (
                <ul className="mobile-nav-sub">
                  {item.dropdown.map((sub, idx) => {
                    const isObj = typeof sub === "object";
                    const subLabel = isObj ? sub.label : sub;
                    const subHref = isObj ? sub.href : "#";
                    return (
                      <li key={idx}>
                        <Link
                          href={subHref}
                          onClick={() => setMobileOpen(false)}
                        >
                          {subLabel}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}

            </li>

          ))}

        </ul>

      </div>
    </>
  );
}
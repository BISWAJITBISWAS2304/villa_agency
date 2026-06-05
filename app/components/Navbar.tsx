"use client";
import {useState} from "react";
import Link from "next/link";
export default function Navbar() {
  return (
    <>
      <header className="header-area header-sticky">
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <nav className="main-nav">
                      <Link href="/" className="logo">
                        <h1>Villa</h1>
                      </Link>
                      <ul className="nav">
                        <li><Link href="/" className="active">Home</Link></li>
                        <li><Link href="/properties">Properties</Link></li>
                        <li><Link href="/property-details">Property Details</Link></li>
                        <li><Link href="/contact">Contact Us</Link></li>
                        <li><Link href="#"><i className="fa fa-calendar"></i> Schedule a visit</Link></li>
                      </ul>   
                      <a className='menu-trigger'>
                        <span>Menu</span>
                      </a>
                    </nav>
                </div>
            </div>
        </div>
      </header>
    </>
  );
}
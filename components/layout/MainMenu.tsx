"use client";
import Link from "next/link";

export default function MainMenu() {
    return (
        <ul className="navbar-nav mx-auto gap-4 align-items-lg-center">
            <li className="nav-item">
                <Link className="nav-link text-uppercase" href="/">
                    Home
                </Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link text-uppercase" href="/services">
                    Services
                </Link>
            </li>
            <li className="nav-item dropdown menu-item-has-children">
                <Link className="nav-link text-uppercase" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Event
                </Link>
                <ul className="dropdown-menu">
                    <li>
                        <Link className="dropdown-item text-capitalize" href="/event-list">
                            Event List
                        </Link>
                    </li>
                    <li>
                        <Link className="dropdown-item text-capitalize" href="/event-details">
                            Event Details
                        </Link>
                    </li>
                </ul>
            </li>
            <li className="nav-item dropdown menu-item-has-children">
                <Link className="nav-link text-uppercase" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Pages
                </Link>
                <ul className="dropdown-menu">
                    <li>
                        <Link className="dropdown-item text-capitalize" href="/speakers">
                            Speakers
                        </Link>
                    </li>
                    <li>
                        <Link className="dropdown-item text-capitalize" href="/speakers-details">
                            Speakers Details
                        </Link>
                    </li>
                    <li>
                        <Link className="dropdown-item text-capitalize" href="/ticket">
                            Ticket
                        </Link>
                    </li>
                </ul>
            </li>
            <li className="nav-item">
                <Link className="nav-link text-uppercase" href="/contact">
                    Contact Us
                </Link>
            </li>
        </ul>
    );
}

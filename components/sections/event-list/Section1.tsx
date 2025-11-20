import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*conference-event-list home section 1*/}
            <section className="conference-event-list-section-1 position-relative pt-120 pb-120 overflow-hidden">
                <div className="container">
                    <div className="portfolio-project mb-7 wow img-custom-anim-left">
                        <div className="project">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="row">
                                        <div className="col-md-2">
                                            <strong>01</strong>
                                        </div>
                                        <div className="col-md-10">
                                            <h6>
                                                <Link href="/event-details">World Business Leaders Summit 2025</Link>
                                            </h6>
                                            <p className="mb-5 mt-3">Influential figures from across the globe, in one place.Meh synth Schlitz, temp duis single-origin coffee ea next.</p>
                                            <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-md-5 gap-4">
                                                <div>
                                                    <p className="btn-text text-dark mb-2">Workshop</p>
                                                    <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                                    <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">NYC, US</p>
                                                    <p className="fs-7 mb-0 text-uppercase">location</p>
                                                </div>
                                            </div>
                                            <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                                                <span>Get ticket</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_1316_1952)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1 offset-md-2">
                                    <Link href="/event-details">
                                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-list/bg.png" alt="AstraX" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-project mb-7 wow img-custom-anim-left">
                        <div className="project">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="row">
                                        <div className="col-md-2">
                                            <strong>02</strong>
                                        </div>
                                        <div className="col-md-10">
                                            <h6>
                                                <Link href="/event-details">Global Synergy: Business &amp; Innovation Summit 2025</Link>
                                            </h6>
                                            <p className="mb-5 mt-3">Influential figures from across the globe, in one place.Meh synth Schlitz, temp duis single-origin coffee ea next.</p>
                                            <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-md-5 gap-4">
                                                <div>
                                                    <p className="btn-text text-dark mb-2">Workshop</p>
                                                    <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                                    <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">NYC, US</p>
                                                    <p className="fs-7 mb-0 text-uppercase">location</p>
                                                </div>
                                            </div>
                                            <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                                                <span>Get ticket</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_1316_1952)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1 offset-md-2">
                                    <Link href="/event-details">
                                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-list/bg-1.png" alt="AstraX" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-project mb-7 wow img-custom-anim-left">
                        <div className="project">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="row">
                                        <div className="col-md-2">
                                            <strong>03</strong>
                                        </div>
                                        <div className="col-md-10">
                                            <h6>
                                                <Link href="/event-details">Future Frontiers: AI &amp; Tech Conference 2025</Link>
                                            </h6>
                                            <p className="mb-5 mt-3">Influential figures from across the globe, in one place.Meh synth Schlitz, temp duis single-origin coffee ea next.</p>
                                            <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-md-5 gap-4">
                                                <div>
                                                    <p className="btn-text text-dark mb-2">Workshop</p>
                                                    <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                                    <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">NYC, US</p>
                                                    <p className="fs-7 mb-0 text-uppercase">location</p>
                                                </div>
                                            </div>
                                            <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                                                <span>Get ticket</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_1316_1952)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1 offset-md-2">
                                    <Link href="/event-details">
                                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-list/bg-2.png" alt="AstraX" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-project mb-7 wow img-custom-anim-left">
                        <div className="project">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="row">
                                        <div className="col-md-2">
                                            <strong>04</strong>
                                        </div>
                                        <div className="col-md-10">
                                            <h6>
                                                <Link href="/event-details">InnovateX: The Future of Entrepreneurship</Link>
                                            </h6>
                                            <p className="mb-5 mt-3">Influential figures from across the globe, in one place.Meh synth Schlitz, temp duis single-origin coffee ea next.</p>
                                            <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-md-5 gap-4">
                                                <div>
                                                    <p className="btn-text text-dark mb-2">Workshop</p>
                                                    <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                                    <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">NYC, US</p>
                                                    <p className="fs-7 mb-0 text-uppercase">location</p>
                                                </div>
                                            </div>
                                            <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                                                <span>Get ticket</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_1316_1952)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1 offset-md-2">
                                    <Link href="/event-details">
                                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-list/bg-3.png" alt="AstraX" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-project mb-7 wow img-custom-anim-left">
                        <div className="project">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="row">
                                        <div className="col-md-2">
                                            <strong>05</strong>
                                        </div>
                                        <div className="col-md-10">
                                            <h6>
                                                <Link href="/event-details">Sustainable Horizons: Green Economy Conference</Link>
                                            </h6>
                                            <p className="mb-5 mt-3">Influential figures from across the globe, in one place.Meh synth Schlitz, temp duis single-origin coffee ea next.</p>
                                            <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-md-5 gap-4">
                                                <div>
                                                    <p className="btn-text text-dark mb-2">Workshop</p>
                                                    <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                                    <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">NYC, US</p>
                                                    <p className="fs-7 mb-0 text-uppercase">location</p>
                                                </div>
                                            </div>
                                            <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                                                <span>Get ticket</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_1316_1952)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1 offset-md-2">
                                    <Link href="/event-details">
                                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-list/bg-4.png" alt="AstraX" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-project mb-7 wow img-custom-anim-left">
                        <div className="project">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="row">
                                        <div className="col-md-2">
                                            <strong>06</strong>
                                        </div>
                                        <div className="col-md-10">
                                            <h6>
                                                <Link href="/event-details">Vision 2030: Leadership &amp; Strategy Summit</Link>
                                            </h6>
                                            <p className="mb-5 mt-3">Influential figures from across the globe, in one place.Meh synth Schlitz, temp duis single-origin coffee ea next.</p>
                                            <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-md-5 gap-4">
                                                <div>
                                                    <p className="btn-text text-dark mb-2">Workshop</p>
                                                    <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                                    <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">NYC, US</p>
                                                    <p className="fs-7 mb-0 text-uppercase">location</p>
                                                </div>
                                            </div>
                                            <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                                                <span>Get ticket</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_1316_1952)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1 offset-md-2">
                                    <Link href="/event-details">
                                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-list/bg-5.png" alt="AstraX" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-project mb-7 wow img-custom-anim-left">
                        <div className="project">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="row">
                                        <div className="col-md-2">
                                            <strong>07</strong>
                                        </div>
                                        <div className="col-md-10">
                                            <h6>
                                                <Link href="/event-details">The Power of Connection: Networking &amp; Growth Expo</Link>
                                            </h6>
                                            <p className="mb-5 mt-3">Influential figures from across the globe, in one place.Meh synth Schlitz, temp duis single-origin coffee ea next.</p>
                                            <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-md-5 gap-4">
                                                <div>
                                                    <p className="btn-text text-dark mb-2">Workshop</p>
                                                    <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                                    <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">NYC, US</p>
                                                    <p className="fs-7 mb-0 text-uppercase">location</p>
                                                </div>
                                            </div>
                                            <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                                                <span>Get ticket</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_1316_1952)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1 offset-md-2">
                                    <Link href="/event-details">
                                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-list/bg-6.png" alt="AstraX" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-project mb-7 wow img-custom-anim-left">
                        <div className="project">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="row">
                                        <div className="col-md-2">
                                            <strong>08</strong>
                                        </div>
                                        <div className="col-md-10">
                                            <h6>
                                                <Link href="/event-details">Revolutionizing Tomorrow: Smart Cities &amp; Tech Forum</Link>
                                            </h6>
                                            <p className="mb-5 mt-3">Influential figures from across the globe, in one place.Meh synth Schlitz, temp duis single-origin coffee ea next.</p>
                                            <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-md-5 gap-4">
                                                <div>
                                                    <p className="btn-text text-dark mb-2">Workshop</p>
                                                    <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                                    <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">NYC, US</p>
                                                    <p className="fs-7 mb-0 text-uppercase">location</p>
                                                </div>
                                            </div>
                                            <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                                                <span>Get ticket</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_1316_1952)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1 offset-md-2">
                                    <Link href="/event-details">
                                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-list/bg-7.png" alt="AstraX" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-project mb-7 wow img-custom-anim-left">
                        <div className="project">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="row">
                                        <div className="col-md-2">
                                            <strong>09</strong>
                                        </div>
                                        <div className="col-md-10">
                                            <h6>
                                                <Link href="/event-details">Elevate 2025: Women in Business &amp; Leadership Conference</Link>
                                            </h6>
                                            <p className="mb-5 mt-3">Influential figures from across the globe, in one place.Meh synth Schlitz, temp duis single-origin coffee ea next.</p>
                                            <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-md-5 gap-4">
                                                <div>
                                                    <p className="btn-text text-dark mb-2">Workshop</p>
                                                    <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                                    <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">NYC, US</p>
                                                    <p className="fs-7 mb-0 text-uppercase">location</p>
                                                </div>
                                            </div>
                                            <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                                                <span>Get ticket</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_1316_1952)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1 offset-md-2">
                                    <Link href="/event-details">
                                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-list/bg-8.png" alt="AstraX" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-project mb-7 wow img-custom-anim-left">
                        <div className="project">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="row">
                                        <div className="col-md-2">
                                            <strong>10</strong>
                                        </div>
                                        <div className="col-md-10">
                                            <h6>
                                                <Link href="/event-details">Infinite Possibilities: Global Innovation Summit</Link>
                                            </h6>
                                            <p className="mb-5 mt-3">Influential figures from across the globe, in one place.Meh synth Schlitz, temp duis single-origin coffee ea next.</p>
                                            <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-md-5 gap-4">
                                                <div>
                                                    <p className="btn-text text-dark mb-2">Workshop</p>
                                                    <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                                    <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                                </div>
                                                <div className="ms-md-10 ms-lg-0">
                                                    <p className="btn-text text-dark mb-2">NYC, US</p>
                                                    <p className="fs-7 mb-0 text-uppercase">location</p>
                                                </div>
                                            </div>
                                            <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                                                <span>Get ticket</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <g clipPath="url(#clip0_1316_1952)">
                                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                                                    </g>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1 offset-md-2">
                                    <Link href="/event-details">
                                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-list/bg-9.png" alt="AstraX" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

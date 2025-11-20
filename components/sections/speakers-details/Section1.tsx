import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*conference-speaker-details section 1*/}
            <section className="conference-speaker-details-section-1 position-relative overflow-hidden pb-120 pt-100">
                <div className="container position-relative z-1">
                    <div className="row align-items-center">
                        <div className="col-lg-6 order-3 order-lg-1 mt-lg-0 mt-8">
                            <div className="position-relative d-inline-block" data-aos="fade-right">
                                <img className="rounded-5" src="assets/imgs/pages/conference/page-speaker-details/img-1.png" alt="AstraX" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 order-2">
                            <span className="text-primary fs-7 fw-medium position-relative z-1 btn-text px-2 py-2">speaker</span>
                            <h2 className="text-dark mt-4 mb-4 fs-36 text-anime-style-2">Eliana M. Thompson</h2>
                            <p className="mb-3">Join us at the most anticipated design event of the year! Design Summit 2025 is a global gathering of designers, technologists, and innovators, all committed to pushing the boundaries of creativity and technology.</p>
                            <p className="pb-4">This year’s theme centers on the evolving role of design in crafting meaningful, sustainable, and inclusive experiences. Together, we’ll explore how design intersects with technology, ethics, and culture to influence the way we live, work, and interact with the world.</p>
                            <div className="pe-10 rounded-4">
                                <div className="position-relative py-5 overflow-hidden">
                                    <div className="progress position-relative overflow-visible" role="progressbar" aria-label="Basic example" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
                                        <div className="progress-bar rounded-pill wow img-custom-anim-left" style={{ width: "100%" }} />
                                    </div>
                                    <span className="position-absolute top-0 start-0 mb-2 fs-7 fw-medium">Work experience</span>
                                    <span className="text-opacity-50 position-absolute top-0 end-0 mt-2 fs-7 fw-medium">100%</span>
                                </div>
                            </div>
                            <div className="col-4">
                                <Link href="#" className="btn btn-dark mt-5 mb-3 w-100 btn-slide-bottom btn-slide-bottom--black hover-up">
                                    <span>download cv</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                        <g clipPath="url(#clip0_1316_1256)">
                                            <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="white" />
                                        </g>
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

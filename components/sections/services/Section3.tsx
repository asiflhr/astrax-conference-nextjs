import Link from "next/link";

export default function Section3() {
    return (
        <>
            {/*conference-section-3*/}
            <section className="conference-services-section-3 position-relative overflow-hidden py-120">
                <div className="container">
                    <div className="text-center mb-80">
                        <span className="btn-text text-primary">Agenda Glance</span>
                        <h2 className="mb-0 text-anime-style-3">
                            Information of event <br />
                            schedules
                        </h2>
                    </div>
                    <nav className="d-flex justify-content-center">
                        <div className="nav nav-tabs border-bottom-0" id="nav-tab" role="tablist">
                            <button className="nav-link position-relative btn-text active" aria-label="sunday" id="nav-sunday-tab" data-bs-toggle="tab" data-bs-target="#nav-sunday" type="button" role="tab" aria-controls="nav-sunday" aria-selected="true">
                                sunday
                                <p className="time">1st dec 2025</p>
                                <span className="underline" />
                            </button>
                            <button className="nav-link position-relative btn-text" aria-label="monday" id="nav-monday-tab" data-bs-toggle="tab" data-bs-target="#nav-monday" type="button" role="tab" aria-controls="nav-monday" aria-selected="false">
                                monday
                                <p className="time">2nd dec 2025</p>
                                <span className="underline" />
                            </button>
                            <button className="nav-link position-relative btn-text" aria-label="tuesday" id="nav-tuesday-tab" data-bs-toggle="tab" data-bs-target="#nav-tuesday" type="button" role="tab" aria-controls="nav-tuesday" aria-selected="false">
                                Tuesday
                                <p className="time">3rd dec 2025</p>
                                <span className="underline" />
                            </button>
                        </div>
                    </nav>
                    <div className="tab-content" id="nav-tabContent">
                        <div className="tab-pane fade show active" id="nav-sunday" role="tabpanel" aria-labelledby="nav-sunday-tab" tabIndex={0}>
                            <div className="portfolio-project wow img-custom-anim-top">
                                <div className="border-top pt-6" />
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>01</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">Workshop</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>02</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">ecommerce</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Juliana P. Taylor</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>03</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">ux setup</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Victoria L. Davis</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>04</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">business grow</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Eliana M. Thompson</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>05</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">Workshop</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Gabriella S. Adams</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                        </div>
                        <div className="tab-pane fade" id="nav-monday" role="tabpanel" aria-labelledby="nav-monday-tab" tabIndex={0}>
                            <div className="portfolio-project wow img-custom-anim-top">
                                <div className="border-top pt-6" />
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>01</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">Workshop</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>02</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">ecommerce</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Juliana P. Taylor</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>03</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">ux setup</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Victoria L. Davis</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>04</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">business grow</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Eliana M. Thompson</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>05</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">Workshop</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Gabriella S. Adams</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                        </div>
                        <div className="tab-pane fade" id="nav-tuesday" role="tabpanel" aria-labelledby="nav-tuesday-tab" tabIndex={0}>
                            <div className="portfolio-project wow img-custom-anim-top">
                                <div className="border-top pt-6" />
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>01</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">Workshop</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Penelope N. Harris</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>02</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">ecommerce</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Juliana P. Taylor</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>03</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">ux setup</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Victoria L. Davis</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>04</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">business grow</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Eliana M. Thompson</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                            <div className="portfolio-project wow img-custom-anim-top pt-5">
                                <div className="project d-flex flex-wrap align-items-center justify-content-lg-between gap-2">
                                    <div className="d-flex align-items-center gap-5">
                                        <strong>05</strong>
                                        <div>
                                            <p className="btn-text text-dark mb-2">Workshop</p>
                                            <p className="fs-7 mb-0">9.30 - 10.30 AM</p>
                                        </div>
                                    </div>
                                    <div className="ms-md-10 ms-lg-0">
                                        <p className="btn-text text-dark mb-2">Gabriella S. Adams</p>
                                        <p className="fs-7 mb-0 text-uppercase">speaker</p>
                                    </div>
                                    <p className="pe-md-10 ps-md-10 ms-md-5 ps-lg-0 ms-lg-0">
                                        Influential figures from across the globe, in one place.Meh synth Schlitz, <br />
                                        temp duis single-origin coffee ea next.
                                    </p>
                                </div>
                                <div className="line-bottom border-bottom pt-5" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pt-120 wow img-custom-anim-left mask-image ">
                    <div className="scroll-move-left">
                        <h1 className="fs-140 text-nowrap mb-0 text-primary">Imposed on individuals &amp; businesses based on their income</h1>
                    </div>
                </div>
            </section>
        </>
    );
}

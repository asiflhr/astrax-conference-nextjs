import Link from "next/link";

export default function Footer() {
    return (
        <>
            {/* Footer */}
            <footer>
                <div className="section-footer-10 position-relative bg-dark">
                    <div className="container-fluid position-relative d-flex flex-column flex-lg-row">
                        <div className="container position-relative z-2 order-2 order-lg-1">
                            <div className="pt-120">
                                <div className="row pb-110">
                                    <div className="col-lg-5 col-12">
                                        <Link href="#" className="d-flex align-items-center gap-2 d-inline-flex">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
                                                <g>
                                                    <path className="fill-white" d="M24.5043 9.79724L22.7082 18.3981L35.2929 17.1948L37.1117 7.00605L24.5043 9.79724Z" />
                                                    <path className="fill-white" d="M31.9171 17.6837L23.2697 20.6189L30.6333 30.3865L40.723 26.6545L31.9171 17.6837Z" />
                                                    <path className="fill-white" d="M28.4204 27.86L21.4605 22.2312L16.332 33.3249L24.7296 39.7347L28.4204 27.86Z" />
                                                    <path className="fill-white" d="M17.5913 29.998L19.1912 21.3633L6.63465 22.8288L5.04812 33.0511L17.5913 29.998Z" />
                                                    <path className="fill-white" d="M10.2917 22.1777L18.8717 19.0632L11.2859 9.45346L1.28177 13.3945L10.2917 22.1777Z" />
                                                    <path className="fill-white" d="M13.7243 12.2243L20.8121 17.7054L25.6875 6.50938L17.1442 0.277556L13.7243 12.2243Z" />
                                                </g>
                                            </svg>
                                            <h5 className="mb-0 text-white">Astrax</h5>
                                        </Link>
                                        <div className="d-flex flex-md-row flex-column gap-5 pt-7">
                                            <div data-aos="fade-up" data-aos-delay={200}>
                                                <div className="icon opacity-25">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width={60} height={60} viewBox="0 0 60 60" fill="none">
                                                        <g clipPath="url(#clip0_392_1878)">
                                                            <path d="M41.25 25C48.845 25 55 30.0375 55 36.25C55 39.7425 53.055 42.8625 50 44.925V50L45.09 47.055C43.8317 47.3522 42.543 47.5015 41.25 47.5C33.655 47.5 27.5 42.4625 27.5 36.25C27.5 30.0375 33.655 25 41.25 25Z" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M27.9925 39.245C26.2675 39.735 24.4175 40 22.5 40C20.2785 40.0048 18.0717 39.6398 15.97 38.92L10 42.5V35.4975C6.9075 32.7925 5 29.0875 5 25C5 16.715 12.835 10 22.5 10C31.955 10 39.6575 16.425 40 24.4625V25.045" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M25 20H25.025" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M17.5 20H17.525" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M37.5 35H37.525" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M45 35H45.025" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                        </g>
                                                    </svg>
                                                </div>
                                                <h6 className="mt-5 mb-3 fs-20 text-white">Phone &amp; Email</h6>
                                                <Link href="telto:(123) 456 789 00">
                                                    <p className="mb-0">+(123) 456 789 00</p>
                                                </Link>
                                                <Link href="#">
                                                    <p className="mb-0">info@astrax.com</p>
                                                </Link>
                                            </div>
                                            <div data-aos="fade-up" data-aos-delay={400}>
                                                <div className="icon opacity-25">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width={60} height={60} viewBox="0 0 60 60" fill="none">
                                                        <g clipPath="url(#clip0_392_1887)">
                                                            <path d="M29.8325 12.5H12.5V52.5H45V32.5" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M35 42.5H22.5" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M22.5 32.5H35V22.5H22.5V32.5Z" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M37.5 12.5V7.5" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M45 15L50 10" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                            <path d="M47.5 22.5H52.5" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                        </g>
                                                    </svg>
                                                </div>
                                                <h6 className="mt-5 mb-3 fs-20 text-white">Locations</h6>
                                                <Link href="https://maps.google.com/maps?q=1st+avenue,New+York">
                                                    <p className="mb-0">
                                                        12/A, New Booston Tower, <br />
                                                        Tokyo, China
                                                    </p>
                                                </Link>
                                            </div>
                                        </div>
                                        <Link href="#" className="btn btn-primary mt-8 btn-slide-bottom btn-slide-bottom--red-2 hover-up">
                                            <span>get direction</span>
                                            <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                <g clipPath="url(#clip0_975_263)">
                                                    <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="white" />
                                                </g>
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className="text-start py-4 d-flex align-items-center justify-content-start flex-wrap border-top border-white border-opacity-10">
                                <p className="text-white opacity-50 mb-0">Copyright &amp; design by</p>
                                <Link href="#" className="text-white">
                                    <span className="text-white opacity-100 fw-medium">&nbsp; ©Alithemes &nbsp;</span>
                                </Link>
                                <p className="text-white opacity-50 mb-0">2025, All Rights Reserved</p>
                            </div>
                        </div>
                        <div className="contact-map position-lg-absolute top-0 bottom-0 end-0 w-lg-50 w-100 order-1 order-lg-2 z-3">
                            <iframe className="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25279991725!2d-74.1444877707482!3d40.697631233381586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2zVGjDoG5oIHBo4buRIE5ldyBZb3JrLCBUaeG7g3UgYmFuZyBOZXcgWW9yaywgSG9hIEvhu7M!5e0!3m2!1svi!2s!4v1729152035449!5m2!1svi!2s" width={600} height={450} style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}

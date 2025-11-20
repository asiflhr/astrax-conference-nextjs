import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*conference-event-details header section 1*/}
            <section className="conference-event-details-section-header position-relative z-0 pt-200 pb-250 border-bottom overflow-hidden" data-background="assets/imgs/pages/conference/page-services/header-bg.png">
                <div className="overlay-red" />
                <div className="container position-relative z-1 pt-8 text-lg-start text-center">
                    <div className="row align-items-center">
                        <div className="col-md-10 mx-auto text-center">
                            <span className="btn-text text-white border border-white border-opacity-25 rounded-3 border-2 p-2">Aug 17, 2025 @ 8:00 am - Nov 10, 2025 @ 5:00 pm</span>
                            <h1 className="text-white ds-1 mt-3 text-anime-style-3">Global Business Dynamics Summit 2025</h1>
                        </div>
                    </div>
                </div>
            </section>
            {/*conference-services home section 1*/}
            <section className="conference-event-details-section-1 position-relative z-5 pb-120">
                <div className="container">
                    <div className="m-navigative mb-80 wow img-custom-anim-top">
                        <img className="rounded-3" src="assets/imgs/pages/conference/page-event-details/bg-1.png" alt="AstraX" />
                    </div>
                    <p className="wow img-custom-anim-top">Join us at the most anticipated design event of the year! Design Summit 2025 is a global gathering of designers, technologists, and innovators, all committed to pushing the boundaries of creativity and technology. Together, we’ll explore the transformative power of design in shaping the future of industries, societies, and human experiences. This year’s theme centers on the evolving role of design in crafting meaningful, sustainable, and inclusive experiences. Together, we’ll explore how design intersects with technology, ethics, and culture to influence the way we live, work, and interact with the world.</p>
                    <h6 className="mt-7 mb-3 text-anime-style-3 overflow-hidden">2025 Theme: Shaping the Future of Human Experience</h6>
                    <p className="mb-4">This year’s theme centers on the evolving role of design in crafting meaningful, sustainable, and inclusive experiences. Together, we’ll explore how design intersects with technology, ethics, and culture to influence the way we live, work, and interact with the world. Hear from pioneers in the design and tech industries as they share their journeys, challenges, and visions for the future. Explore the latest innovations in design software, tools, and products. Experience live demonstrations from leading brands, startups, and technology pioneers. Experience the summit at one of NYC’s premier event spaces, offering breathtaking views, state-of-the-art facilities, and a dynamic environment for creativity and collaboration.</p>
                    <p className="wow img-custom-anim-top">
                        Align your brand with the forefront of design innovation. Our sponsorship packages offer unique opportunities to engage with a global audience of creative professionals. Want to be part of the action? We’re looking for enthusiastic volunteers to help make Design Summit 2025 an unforgettable experience. Design Summit 2025 brings together the brightest minds in design, technology, and innovation for a three-day immersive experience. This year, we’re exploring the theme: "Shaping the Future of Human Experience." Join industry leaders, creative pioneers, and emerging talents as we redefine the boundaries of design., delving into cutting-edge trends, tools, and technologies. Connect with peers, mentors, and potential collaborators through curated networking events,
                        including:
                    </p>
                    <Link href="/ticket" className="mt-5 btn btn-outline-dark border btn-slide-bottom btn-slide-bottom--red hover-up">
                        <span>Get ticket</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                            <g clipPath="url(#clip0_1316_1952)">
                                <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#D60A2B" />
                            </g>
                        </svg>
                    </Link>
                </div>
            </section>
        </>
    );
}

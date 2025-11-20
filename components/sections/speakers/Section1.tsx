import SpeakerCard from "./SpeakerCard";

export default function Section1() {
    const speakers = [
        {
            link: "/speakers-details",
            type: "technology ui",
            img: "img-1.png",
            name: "Natalia T. Morgan",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "business web",
            img: "img-2.png",
            name: "Sophia J. Carter",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "web esports",
            img: "img-3.png",
            name: "Juliana P. Taylor",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "esports",
            img: "img-4.png",
            name: "Olivia R. Bennett",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "technology ui esports",
            img: "img-5.png",
            name: "Victoria L. Davis",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "business web esports",
            img: "img-6.png",
            name: "Amelia K. Hamilton",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "technology esports",
            img: "img-7.png",
            name: "Natalia T. Morgan",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "ui",
            img: "img-8.png",
            name: "Gabriella S. Adams",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "business web esports",
            img: "img-9.png",
            name: "Isabella F. Monroe",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "technology esports",
            img: "img-10.png",
            name: "Eliana M. Thompson",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "technology ui",
            img: "img-11.png",
            name: "Penelope N. Harris",
            category: "Instructor",
        },
        {
            link: "/speakers-details",
            type: "business ui esports",
            img: "img-12.png",
            name: "Gabriella S. Adams",
            category: "Instructor",
        },
    ];
    return (
        <>
            {/*conference-speaker home section 1*/}
            <section className="conference-speaker-section-1 team-filter position-relative pb-120 overflow-hidden">
                <div className="text-center pt-120 pb-6">
                    <div className="button-group filter-button-group filter-menu-active">
                        <button data-aos="fade-left" aria-label="All" data-aos-delay={0} className="btn btn-md btn-filter mb-2 me-2 active" data-filter="*">
                            all
                        </button>
                        <button data-aos="fade-left" aria-label="Technology" data-aos-delay={200} className="btn btn-md btn-filter mb-2 me-2" data-filter=".technology">
                            technology
                        </button>
                        <button data-aos="fade-left" aria-label="Business" data-aos-delay={200} className="btn btn-md btn-filter mb-2 me-2" data-filter=".business">
                            business
                        </button>
                        <button data-aos="fade-left" aria-label="esports" data-aos-delay={800} className="btn btn-md btn-filter mb-2 me-2" data-filter=".esports">
                            esports
                        </button>
                    </div>
                </div>
                <div className="container" data-aos="fade-up">
                    <div className="row g-5 masonary-active justify-content-between">
                        {/* <div className="grid-sizer"></div> */}
                        {speakers.map((speaker, index) => (
                            <SpeakerCard key={index} {...speaker} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

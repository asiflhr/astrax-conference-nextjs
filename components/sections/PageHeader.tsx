import Link from "next/link";

interface PageHeaderProps {
    caption: string;
    title: string;
}

export default function PageHeader({ caption, title }: PageHeaderProps) {
    return (
        <>
            {/*tax-software section header*/}
            <section className="conference-services-section-header position-relative pt-250-keep pb-150 border-bottom overflow-hidden" data-background="assets/imgs/pages/conference/page-services/header-bg.png">
                <>
                    <div className="overlay-red" />
                    <div className="container position-relative z-1">
                        <div className="row align-items-center">
                            <div className="col-12">
                                <span className="btn-text text-white">{caption}</span>
                                <h1 className="text-white ds-1 text-anime-style-2 mb-0">{title}</h1>
                            </div>
                        </div>
                    </div>
                </>
            </section>
        </>
    );
}

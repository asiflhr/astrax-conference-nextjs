"use client";

import { useState } from "react";
import ModalVideo from "react-modal-video";
import "react-modal-video/css/modal-video.css";
import Link from "next/link";

export default function Section2() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            {/*conference home section 2*/}
            <section className="conference-services-section-2 position-relative overflow-hidden">
                <div className="position-relative">
                    <div data-aos="zoom-in" className="image-bg" data-background="assets/imgs/pages/conference/page-services/img-1.png" />
                    <div className="position-absolute top-50 start-50 translate-middle z-2">
                        <Link
                            href="#"
                            className="d-inline-flex fs-7 fw-semibold align-items-center bg-white rounded-circle popup-video play-btn  hover-up icon-shape icon-120"
                            onClick={(e) => {
                                e.preventDefault();
                                setIsOpen(true);
                            }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                                <g clipPath="url(#clip0_349_659)">
                                    <path d="M3.82909 0.396886C2.20629 -0.533976 0.890625 0.228597 0.890625 2.09878V15.8999C0.890625 17.772 2.20629 18.5335 3.82909 17.6036L15.892 10.6856C17.5153 9.75439 17.5153 8.24572 15.892 7.31475L3.82909 0.396886Z" fill="#292929" />
                                </g>
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>
            <ModalVideo channel="youtube" isOpen={isOpen} videoId="2GOTlI8pYeo" onClose={() => setIsOpen(false)} />
        </>
    );
}

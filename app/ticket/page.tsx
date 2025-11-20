import Layout from "@/components/layout/Layout";
import Section7 from "@/components/sections/home/Section7";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/ticket/Section1";
import Section2 from "@/components/sections/ticket/Section2";
import Section3 from "@/components/sections/ticket/Section3";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader caption="business conference 2025: tokyo" title="Event ticket" />
                <Section1 />
                <Section2 />
                <Section3 />
                <Section7 />
            </Layout>
        </>
    );
}

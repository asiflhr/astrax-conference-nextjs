import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/services/Section1";
import Section2 from "@/components/sections/services/Section2";
import Section3 from "@/components/sections/services/Section3";
import Section4H from "@/components/sections/home/Section4";
import Section5H from "@/components/sections/home/Section5";
import Section4 from "@/components/sections/services/Section4";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader caption="business conference 2025: tokyo" title="What we offer" />
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4H />
                <Section5H />
                <Section4 />
            </Layout>
        </>
    );
}

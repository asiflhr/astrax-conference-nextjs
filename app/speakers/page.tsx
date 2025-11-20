import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/speakers/Section1";
import Section2 from "@/components/sections/speakers/Section2";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader caption="business conference 2025: tokyo" title="Event speakers" />
                <Section1 />
                <Section2 />
            </Layout>
        </>
    );
}

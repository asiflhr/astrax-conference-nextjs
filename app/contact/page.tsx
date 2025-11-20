import Layout from "@/components/layout/Layout";
import Section7 from "@/components/sections/home/Section7";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/contact/Section1";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader caption="business conference 2025: tokyo" title="Catch us here" />
                <Section1 />
                <Section7 />
            </Layout>
        </>
    );
}

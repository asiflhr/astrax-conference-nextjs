import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/event-details/Section1";
import Section2 from "@/components/sections/event-details/Section2";
export default function Home() {
    return (
        <>
            <Layout>
                <Section1 />
                <Section2 />
            </Layout>
        </>
    );
}

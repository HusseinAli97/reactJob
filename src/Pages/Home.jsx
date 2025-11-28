import Hero from "../components/Hero";
import HomeCards from "../components/HomeCards";
import JobsListing from "../components/JobsListing";
import ViewAllJobs from "../components/ViewAllJobs";
const Home = () => {
    return (
        <>
            <Hero
                title="Became React Dev"
                subtitle="Find the React job that fits your skills and needs"
            />
            <HomeCards />
            <JobsListing isHome={true}/>
            <ViewAllJobs/>
        </>
    );
};

export default Home;

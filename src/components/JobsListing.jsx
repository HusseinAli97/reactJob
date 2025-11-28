import { useEffect, useState } from "react";
import JobCards from "./JobCards";
import Spinner from "./Spinner";
const JobsListing = ({ isHome = false }) => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchUrl = isHome ? `/api/jobs?_limit=3` : "/api/jobs";
        const fetchJobs = async () => {
            try {
                const res = await fetch(fetchUrl);
                const data = await res.json();
                setJobs(data);
            } catch (error) {
                console.log(`Error on Fetching Data ${error}`);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    },[isHome]);

    return (
        <>
            <section className="bg-blue-50 sm:px-5 lg:px-0 ">
                <div className="container-xl lg:container m-auto">
                    <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
                        {isHome ? "Browse Jobs" : "All Jobs"}
                    </h2>
                    {loading ? (
                        <Spinner loading={loading} />
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4  ">
                            {jobs.map((job) => (
                                <JobCards
                                    key={job.id}
                                    job={job}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default JobsListing;

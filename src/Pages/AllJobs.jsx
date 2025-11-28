import JobsListing from "../components/JobsListing";

const ViewAllJobs = () => {
    return (
        <>
            {/* <section className="bg-blue-50 px-4 py-10">
                <div className="container-xl lg:container m-auto">
                    <h2 className="text-6xl font-bold text-indigo-500 mb-6 text-center">
                        All Jobs
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {jobs.map((job) => (
                            <JobCards
                                key={job.id}
                                job={job}
                            />
                        ))}
                    </div>
                </div>
            </section> */}
            <div className="py-12">
                <JobsListing />
            </div>
        </>
    );
};

export default ViewAllJobs;

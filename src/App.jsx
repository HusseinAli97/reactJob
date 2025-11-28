import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
    RouterProvider,
} from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import AddJobPage from "./Pages/AddJobPage";
import AllJobs from "./Pages/AllJobs";
import EditJobPage from "./Pages/EditJobPage";
import Home from "./Pages/Home";
import JobPage, { jobsLoader } from "./Pages/JobPage";
import NotFoundPage from "./Pages/NotFoundPage";

const App = () => {
    // Add new job
    const addJob = async (newJob) => {
        await fetch(`/api/jobs`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newJob),
        });
        return;
    };
    // deleteJob
    const deleteJob = async (jobid) => {
        await fetch(`/api/jobs/${jobid}`, {
            method: "DELETE",
        });
        return;
    };
    // updateForm
    const editJobSubmit = async (updatedJob, id) => {
        await fetch(`/api/jobs/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedJob),
        });
        return;
    };

    const router = createBrowserRouter(
        createRoutesFromElements(
            <>
                {/*Navbar and other pages as outlet inisde  */}
                <Route element={<MainLayout />}>
                    <Route
                        index
                        element={<Home />}
                    />
                    <Route
                        path="/jobs"
                        element={<AllJobs />}
                    />
                    <Route
                        path="/jobs/:id"
                        element={<JobPage deleteJob={deleteJob} />}
                        loader={jobsLoader}
                    />
                    <Route
                        path="/add-job"
                        element={<AddJobPage addJobSubmit={addJob} />}
                    />
                    <Route
                        path="/edit-job/:id"
                        element={
                            <EditJobPage
                                editJobSubmit={editJobSubmit}
                            />
                        }
                        loader={jobsLoader}
                    />
                    {/* 404 Page */}
                    <Route
                        path="*"
                        element={<NotFoundPage />}
                    />
                </Route>
            </>
        )
    );
    return <RouterProvider router={router} />;
};

export default App;

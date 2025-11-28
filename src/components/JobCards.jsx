import { useState } from "react";
import { FaMapMarker } from "react-icons/fa";
import { Link } from "react-router-dom";
const JobCards = (props) => {
    const { job } = props;
    const { type, title, salary, location, description, id } = job;
    const [showText, setShowText] = useState(false);
    const describeLength = description.length >= 140;
    const truncText = showText
        ? description
        : description.substring(0, 140);

    return (
        <>
            <div className="bg-white rounded-xl shadow-md relative  hover:scale-105 transition-all duration-500">
                <div className="grid grid-rows-3 p-2 ">
                    <div className="mb-6 p-2">
                        <div className="text-gray-600 my-2">
                            {type}
                        </div>
                        <h3 className="text-xl font-bold">{title}</h3>
                    </div>

                    <div className="mb-5 ">
                        {truncText}
                        <button
                            onClick={() => {
                                setShowText((previous) => !previous);
                            }}
                            className="text-indigo-200 hover:text-indigo-500">
                            {describeLength
                                ? showText
                                    ? "<=Less"
                                    : "...More"
                                : ""}
                        </button>
                    </div>

                    <div className="num3">
                        <h3 className="text-indigo-500 mb-2">
                            {salary} / Year
                        </h3>

                        <div className="border border-gray-300 mb-5"></div>

                        <div className="flex flex-col lg:flex-row justify-between mb-4 ">
                            <div className="text-orange-700 mb-3">
                                <FaMapMarker className="inline mb-1 mr-1 text-lg" />
                                {location}
                            </div>
                            <Link
                                to={`/jobs/${id}`}
                                className=" h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-center text-sm">
                                Read More
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default JobCards;

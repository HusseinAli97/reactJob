import CircleLoader from "react-spinners/CircleLoader"
const Spinner = ({ loading }) => {
    const override = {
        display: "block",
        margin: "150px auto",
    };
    return (
        <CircleLoader
            color="#4338ca"
            loading={loading}
            cssOverride={override}
            size={250}
        />
    );
};

export default Spinner;

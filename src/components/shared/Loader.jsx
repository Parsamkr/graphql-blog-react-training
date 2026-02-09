import { TailSpin } from "react-loader-spinner";

function Loader() {
  return (
    <div
      style={{
        width: "100%",
        height: "100dvh",
        display: "flex",
        justifyContent: "center",
        paddingTop: "150px",
      }}
    >
      <TailSpin height="100" width="100" color="grey" ariaLabel="loading" />;
    </div>
  );
}

export default Loader;

import Connection from "./Connection";
import Todos from "./Todos";
// import Users from "../../(kambaz)/account/users/page";

export default function Lab6() {
  return (
    <div id="wd-lab6" className="p-4">
      <h2 className="mb-4 text-2xl font-bold">Lab 6</h2>
      <Connection />
      <hr className="my-4" />
      <Todos />
      <hr className="my-4" />
      {/* <Users /> */}
    </div>
  );
}

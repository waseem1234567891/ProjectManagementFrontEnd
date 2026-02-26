import { Outlet } from "react-router-dom";
import Menu from "./Menu"; // your navbar component

export default function Layout() {
  return (
    <div>
      <Menu />
      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}

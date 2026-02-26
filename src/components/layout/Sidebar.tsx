import { NavLink } from "react-router-dom";

const linkBase = "block rounded-xl px-3 py-2 text-sm";
const linkFn = ({ isActive }: { isActive: boolean }) =>
  `${linkBase} ${isActive ? "bg-black text-white" : "hover:bg-black/5"}`;

export function Sidebar() {
  return (
    <aside className="rounded-2xl bg-white p-3 shadow-sm">
      <div className="px-3 py-2 text-lg font-semibold">Заказы</div>
      <nav className="mt-2 space-y-1">
        <NavLink to="/dashboard" className={linkFn}>Дашборд</NavLink>
        <NavLink to="/orders" className={linkFn}>Заказы</NavLink>
      </nav>
    </aside>
  );
}
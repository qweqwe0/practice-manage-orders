import { Button } from "../ui/Button";
import { useAppDispatch } from "../../app/hooks";
import { logout } from "../../store/auth/authSlice";
import { useNavigate } from "react-router-dom";

export function Topbar() {
  const dispatch = useAppDispatch();
  const nav = useNavigate();

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm flex items-center justify-between">
      <div>
        <div className="text-sm text-black/60">Панель управления</div>
        <div className="text-lg font-semibold">Статистика и заказы</div>
      </div>
      <Button
        variant="ghost"
        onClick={() => {
          dispatch(logout());
          nav("/login", { replace: true });
        }}
      >
        Выйти
      </Button>
    </div>
  );
}
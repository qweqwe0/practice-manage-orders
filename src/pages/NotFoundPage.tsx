import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <div className="min-h-screen grid place-items-center bg-black/5 p-4">
      <div className="rounded-2xl bg-white p-6 shadow-sm text-center">
        <div className="text-2xl font-semibold">404</div>
        <div className="mt-2 text-sm text-black/60">Страница не найдена</div>
        <div className="mt-4">
          <Link to="/dashboard"><Button>На главную</Button></Link>
        </div>
      </div>
    </div>
  );
}
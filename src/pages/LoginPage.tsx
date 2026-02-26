import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { useAppDispatch } from "../app/hooks";
import { loginSuccess } from "../store/auth/authSlice";

type FormValues = {
  email: string;
  password: string;
};

export function LoginPage() {
  const dispatch = useAppDispatch();
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<FormValues>({
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: FormValues) => {
    // имитация логина
    dispatch(loginSuccess(`mock_token_${Date.now()}`));
    nav("/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen grid place-items-center bg-black/5 p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Вход</h1>
        <p className="mt-1 text-sm text-black/60">Введите email и пароль</p>

        <div className="mt-6 space-y-4">
          <Input
            label="Email"
            placeholder="you@mail.com"
            error={errors.email?.message}
            {...register("email", {
              required: "Email обязателен",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Введите корректный email" },
            })}
          />

          <Input
            label="Пароль"
            type="password"
            placeholder="••••••"
            error={errors.password?.message}
            {...register("password", {
              required: "Пароль обязателен",
              minLength: { value: 5, message: "Минимум 5 символов" },
            })}
          />

          <Button type="submit" className="w-full" disabled={!isValid || isSubmitting}>
            {isSubmitting ? "Входим…" : "Войти"}
          </Button>
        </div>
      </form>
    </div>
  );
}
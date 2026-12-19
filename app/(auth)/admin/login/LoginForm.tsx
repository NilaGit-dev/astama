"use client";

import { useActionState } from "react";
import { submitLogin } from "./action";

export default function LoginForm() {
  const [_state, formAction, pending] = useActionState(submitLogin, {
    success: false,
    errors: {
      username: "",
      password: "",
    },
  });

  return (
    <form action={formAction}>
      <input type="text" name="username" placeholder="Username" />
      <input type="password" name="password" placeholder="Password" />
      <button type="submit" disabled={pending}>
        {pending ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}

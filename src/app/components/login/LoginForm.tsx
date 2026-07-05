import GoogleButton from "./GoogleButton";
import Divider from "./Divider";
import EmailInput from "./EmailInput";
import PasswordInput from "./PasswordInput";
import RememberMe from "./Rememberme";
import LoginButton from "./LoginButton";
;

export default function LoginForm() {
  return (
    <form className="space-y-6">

      <GoogleButton />

      <Divider />

      <EmailInput />

      <PasswordInput />

      <RememberMe />

      <LoginButton />

      

    </form>
  );
}
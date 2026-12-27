import Link from "next/link";
import SignUpForm from "./SignUpForm";

export default function SignUpRightSide() {
  return (
    <section className="flex flex-1 items-center justify-center bg-white  px-8">
      <div className="w-full max-w-md">

        <SignUpForm />
      </div>
    </section>
  );
}

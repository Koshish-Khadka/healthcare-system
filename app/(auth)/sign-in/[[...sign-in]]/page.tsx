import { SignIn } from "@clerk/nextjs";
const Signin = () => {
  return <SignIn  forceRedirectUrl="/"/>;
};

export default Signin;

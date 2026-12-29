import { SignInForm } from "./_components/SignInForm";

const SignInPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) => {
  const params = await searchParams;
  return (
    <div className="flex w-full items-center justify-center px-4 py-8 sm:px-6 md:py-12">
      <div className="w-full max-w-md animate-fade-in-up">
        <SignInForm redirect={params?.redirect} />
      </div>
    </div>
  );
};

export default SignInPage;

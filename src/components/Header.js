import {
  ClerkLoaded,
  SignIn,
  SignUp,
} from "@clerk/clerk-react";

const Header = () => {
  return (
    <div className="absolute top-0 left-0 z-20 w-full h-screen flex flex-col items-center justify-start pt-6 bg-gradient-to-b from-black/60 to-black/30">
      
      {/* Netflix Logo */}
      <img
        className="w-40 mb-8"
        src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-08-26/consent/87b6a5c0-0104-4e96-a291-092c11350111/0198e689-25fa-7d64-bb49-0f7e75f898d2/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
        alt="Netflix Logo"
      />

      {/* SignIn and SignUp Side-by-Side */}
      <ClerkLoaded>
        <div className="flex flex-col md:flex-row gap-10">
          <SignIn
            appearance={{
              elements: {
                card: "custom-signin-card p-6 shadow-lg bg-white rounded-md",
                formButtonPrimary: "custom-signin-button bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded",
                 footer: 'hidden',
              },
            }}
          />
        </div>
      </ClerkLoaded>
    </div>
  );
};

export default Header;

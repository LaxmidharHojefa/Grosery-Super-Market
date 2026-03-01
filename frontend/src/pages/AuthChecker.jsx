import { useAuth } from "../context/AuthContext";

const AuthChecker = ({ children }) => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <h2 className="text-xl font-semibold text-[#33B44A]">Loading Supermarket...</h2>
      </div>
    );
  }

  return children;
};

export default AuthChecker;


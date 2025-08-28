import { Link } from "react-router-dom";
import Button from "../Commponent/Button";

function Welcome() {
  return (
    <div className="flex flex-col justify-end h-full p-6">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome to PopX</h1>
        <p className="text-gray-500 text-sm mt-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

       <div className="p-6 text-center">
         <h1 className="text-xl font-bold mb-4">Welcome</h1>
         <p className="text-gray-600">Navigate to Account Settings to see the profile UI.</p>
       </div>

      <div className="space-y-3">
        <Link to="/signup">
          <Button label="Create Account" variant="primary" />
        </Link>
        <Link to="/login">
          <Button label="Already Registered? Login" variant="secondary" />
        </Link>
      </div>
    </div>
  );
}

export default Welcome;

import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <div className="z-[1] mt-auto bg-transparent py-10 text-gray-400 md:px-12">
      <div className="relative flex flex-col items-center gap-1 md:flex-row md:justify-between md:gap-0">
        <div className="text-center text-sm md:absolute md:left-1/2 md:-translate-x-1/2 md:transform gap-1">
          <Link className="hover:underline mr-1" target="_blank" to={`/docs/privacy-policy`}>Privacy Policy</Link>
          |
          <Link className="hover:underline mx-1" target="_blank" to={`/docs/terms-of-service`}>Terms Of Services</Link>
          |
          <Link className="hover:underline mx-1" target="_blank" to={`/docs/fees`}>Fees</Link>
          |
          <Link className="hover:underline ml-1" target="_blank" to={`/docs/risk-disclosure-statement`}>Risk Disclosure Statement</Link>
        </div>
      </div>
    </div>
  );
};
import paygoLogo from "@/assets/paygo-logo.jpeg";

const Logo = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      <img 
        src={paygoLogo} 
        alt="PayGo Digital" 
        className="w-28 h-28 rounded-2xl shadow-2xl object-cover"
      />
    </div>
  );
};

export default Logo;

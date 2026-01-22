import { useState } from "react";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import VerificationForm from "@/components/VerificationForm";
import PaymentNoticeDialog from "@/components/PaymentNoticeDialog";
import PaymentDetails from "@/components/PaymentDetails";
import LoadingState from "@/components/LoadingState";

const Index = () => {
  const [status, setStatus] = useState<"idle" | "initialLoading" | "form" | "payment" | "loading" | "success">("idle");
  const [showWarning, setShowWarning] = useState(false);

  const handleBegin = () => {
    setStatus("initialLoading");
  };

  const handleInitialLoadingComplete = () => {
    setStatus("form");
  };

  const handleFormSubmit = () => {
    setShowWarning(true);
  };

  const handleWarningConfirm = () => {
    setShowWarning(false);
    setStatus("payment");
  };

  const handlePaymentSubmit = () => {
    setStatus("loading");
  };

  const handleLoadingComplete = () => {
    setStatus("success");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-10">
      <div className="flex flex-col items-center gap-8 max-w-md w-full">
        <Logo />
        
        {status === "success" ? (
          <div className="flex flex-col items-center gap-6 animate-scale-in">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-primary animate-fade-in" />
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Verification Complete</h2>
              <p className="text-muted-foreground">
                Your account has been successfully validated.
              </p>
            </div>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => setStatus("idle")}
              className="mt-2"
            >
              Start Over
            </Button>
          </div>
        ) : status === "loading" ? (
          <LoadingState onComplete={handleLoadingComplete} title="Verifying Payment" description="Please wait while we confirm your transaction..." />
        ) : status === "initialLoading" ? (
          <LoadingState onComplete={handleInitialLoadingComplete} />
        ) : status === "payment" ? (
          <PaymentDetails onSubmit={handlePaymentSubmit} />
        ) : status === "form" ? (
          <VerificationForm 
            onSubmit={handleFormSubmit} 
            isLoading={false} 
          />
        ) : (
          <>
            <div className="text-center space-y-3">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                PayGo Validation
              </h1>
              <p className="text-muted-foreground text-lg">
                Start your verification process.
              </p>
            </div>

            <Button 
              size="lg" 
              onClick={handleBegin}
              className="w-full max-w-xs h-14 text-lg font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 hover:scale-[1.02]"
            >
              Begin
            </Button>
          </>
        )}
      </div>

      <PaymentNoticeDialog 
        open={showWarning} 
        onConfirm={handleWarningConfirm} 
      />

    </div>
  );
};

export default Index;

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Clock, Upload } from "lucide-react";
import { toast } from "sonner";

interface PaymentDetailsProps {
  onSubmit: () => void;
}

const ACCOUNT_DETAILS = {
  accountNumber: "8131959262",
  accountName: "NANKO DINFA",
  bankName: "MOMO PSB",
  amount: "₦14,900",
};

const PaymentDetails = ({ onSubmit }: PaymentDetailsProps) => {
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes in seconds
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard`);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === "image/png" || file.type === "image/jpeg") {
        setSelectedFile(file);
      } else {
        toast.error("Please select a PNG or JPG file");
      }
    }
  };

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = () => {
    if (!selectedFile) {
      toast.error("Please upload verification proof");
      return;
    }
    onSubmit();
  };

  return (
    <div className="w-full max-w-md animate-fade-in">
      <div className="border border-border rounded-lg p-6 bg-card">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Verification Details
        </h2>
        <p className="text-muted-foreground text-center mb-4">
          Review the account details below
        </p>

        {/* Timer */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 bg-red-600/20 text-red-500 px-4 py-2 rounded-full">
            <Clock className="w-5 h-5" />
            <span className="font-bold text-lg">{formatTime(timeLeft)}</span>
          </div>
        </div>

        {/* Account Details Card */}
        <div className="bg-muted/30 rounded-lg p-4 space-y-4 mb-6">
          {/* Account Number */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Account Number</p>
              <p className="text-foreground text-xl font-semibold">
                {ACCOUNT_DETAILS.accountNumber}
              </p>
            </div>
            <button
              onClick={() =>
                copyToClipboard(ACCOUNT_DETAILS.accountNumber, "Account number")
              }
              className="p-2 hover:bg-muted rounded-md transition-colors"
            >
              <Copy className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          <div className="border-t border-border" />

          {/* Account Name */}
          <div>
            <p className="text-muted-foreground text-sm">Account Name</p>
            <p className="text-foreground text-xl font-semibold">
              {ACCOUNT_DETAILS.accountName}
            </p>
          </div>

          <div className="border-t border-border" />

          {/* Bank */}
          <div>
            <p className="text-muted-foreground text-sm">Bank</p>
            <p className="text-foreground text-xl font-semibold">
              {ACCOUNT_DETAILS.bankName}
            </p>
          </div>

          <div className="border-t border-border" />

          {/* Required Amount */}
          <div>
            <p className="text-muted-foreground text-sm">Required Amount</p>
            <p className="text-red-500 text-2xl font-bold">
              {ACCOUNT_DETAILS.amount}
            </p>
          </div>
        </div>

        {/* File Upload */}
        <div className="mb-6">
          <p className="text-muted-foreground text-sm mb-3">
            Upload Verification Proof (PNG or JPG)
          </p>
          <div className="flex items-center gap-3 bg-muted/30 rounded-lg p-2">
            <Button
              type="button"
              onClick={handleChooseFile}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <Upload className="w-4 h-4 mr-2" />
              Choose File
            </Button>
            <span className="text-muted-foreground text-sm truncate">
              {selectedFile ? selectedFile.name : "no file selected"}
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          className="w-full h-12 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white"
        >
          Submit Proof
        </Button>
      </div>
    </div>
  );
};

export default PaymentDetails;

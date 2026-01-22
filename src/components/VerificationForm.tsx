import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";

const BANKS = [
  "Access Bank",
  "Citibank",
  "Ecobank",
  "Fidelity Bank",
  "First Bank of Nigeria",
  "First City Monument Bank",
  "Globus Bank",
  "Guaranty Trust Bank",
  "Heritage Bank",
  "Keystone Bank",
  "Polaris Bank",
  "Providus Bank",
  "Stanbic IBTC Bank",
  "Standard Chartered Bank",
  "Sterling Bank",
  "SunTrust Bank",
  "Union Bank of Nigeria",
  "United Bank for Africa",
  "Unity Bank",
  "Wema Bank",
  "Zenith Bank",
];

interface VerificationFormProps {
  onSubmit: () => void;
  isLoading: boolean;
}

const VerificationForm = ({ onSubmit, isLoading }: VerificationFormProps) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    userId: "",
    payId: "",
    phoneNumber: "",
    bank: "",
    accountNumber: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const isFormValid = Object.values(formData).every((val) => val.trim() !== "");

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5 animate-fade-in">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
          PayGo Validation
        </h1>
        <p className="text-muted-foreground">
          Activate your PayGo account to complete validation.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-foreground font-medium">
            Full Name
          </Label>
          <Input
            id="fullName"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            className="h-12 bg-card border-border placeholder:text-muted-foreground/60"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground font-medium">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={handleChange}
            className="h-12 bg-card border-border placeholder:text-muted-foreground/60"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="userId" className="text-foreground font-medium">
            User ID (10 digits)
          </Label>
          <Input
            id="userId"
            name="userId"
            placeholder="Enter 10-digit User ID"
            value={formData.userId}
            onChange={handleChange}
            maxLength={10}
            className="h-12 bg-card border-border placeholder:text-muted-foreground/60"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="payId" className="text-foreground font-medium">
            PayID
          </Label>
          <Input
            id="payId"
            name="payId"
            placeholder="Enter your PayID"
            value={formData.payId}
            onChange={handleChange}
            className="h-12 bg-card border-border placeholder:text-muted-foreground/60"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phoneNumber" className="text-foreground font-medium">
            Phone Number
          </Label>
          <Input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            placeholder="Enter your phone number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="h-12 bg-card border-border placeholder:text-muted-foreground/60"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bank" className="text-foreground font-medium">
            Bank
          </Label>
          <Select
            value={formData.bank}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, bank: value }))}
          >
            <SelectTrigger className="h-12 bg-card border-border">
              <SelectValue placeholder="Select your bank" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {BANKS.map((bank) => (
                <SelectItem key={bank} value={bank}>
                  {bank}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="accountNumber" className="text-foreground font-medium">
            Account Number
          </Label>
          <Input
            id="accountNumber"
            name="accountNumber"
            placeholder="Enter your account number"
            value={formData.accountNumber}
            onChange={handleChange}
            className="h-12 bg-card border-border placeholder:text-muted-foreground/60"
          />
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={!isFormValid || isLoading}
        className="w-full h-14 text-lg font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 mt-6"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Validating...
          </>
        ) : (
          "Validate Account"
        )}
      </Button>
    </form>
  );
};

export default VerificationForm;

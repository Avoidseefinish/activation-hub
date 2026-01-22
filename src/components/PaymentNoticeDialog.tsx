import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle, X } from "lucide-react";

interface PaymentNoticeDialogProps {
  open: boolean;
  onConfirm: () => void;
}

const PaymentNoticeDialog = ({ open, onConfirm }: PaymentNoticeDialogProps) => {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="bg-card border-border max-w-md mx-4">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-xl font-bold text-foreground">
            <AlertTriangle className="w-6 h-6 text-yellow-500" />
            Important Payment Notice
          </AlertDialogTitle>
        </AlertDialogHeader>
        
        <AlertDialogDescription asChild>
          <div className="space-y-4 text-muted-foreground">
            <ul className="space-y-3 list-disc list-inside">
              <li>
                Transfer the <strong className="text-foreground">exact amount</strong> shown on this page.
              </li>
              <li>
                Upload a clear <strong className="text-foreground">payment screenshot</strong> immediately after transfer.
              </li>
            </ul>

            <div className="flex items-start gap-2 text-yellow-500">
              <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <p>
                <strong>Avoid using Opay bank.</strong>{" "}
                <span className="text-muted-foreground">
                  Due to temporary network issues from Opay servers, payments made with Opay may not be confirmed. Please use{" "}
                  <strong className="text-foreground">any other Nigerian bank</strong> for instant confirmation.
                </span>
              </p>
            </div>

            <div className="flex items-start gap-2 text-green-500">
              <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <p className="text-muted-foreground">
                Payments made with other banks are confirmed within minutes.
              </p>
            </div>

            <div className="flex items-start gap-2 text-red-500">
              <X className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <p className="text-muted-foreground">
                Do not dispute your payment under any circumstances — disputes delay confirmation.
              </p>
            </div>
          </div>
        </AlertDialogDescription>

        <AlertDialogFooter className="mt-4">
          <Button
            onClick={onConfirm}
            className="w-full h-12 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white"
          >
            I Understand
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default PaymentNoticeDialog;

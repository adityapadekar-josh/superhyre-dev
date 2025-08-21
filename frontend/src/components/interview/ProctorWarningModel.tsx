import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";


type Props = {
  isOpen: boolean;
  onClose?: () => void;
  count: number;
  maxWarnings: number;
};

export const ProctorWarningModal = ({
  isOpen,
  onClose,
  count,
  maxWarnings,
}: Props) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
    <DialogContent className="max-w-md">
      <DialogHeader>
        <AlertTriangle className="text-yellow-500 w-16 h-16 mx-auto mb-4" />
        <DialogTitle className="text-center text-2xl font-bold text-red-600">
          Window/Tab Switch Warning
        </DialogTitle>
      </DialogHeader>

      <div className="mt-4 text-center space-y-4">
        <p className="text-lg">
          You have switched the window/tab{" "}
          <span className="font-bold text-red-600">{count} time{count !== 1 && 's'}</span>.
        </p>
        <p className="text-sm text-gray-600">
          After <span className="font-semibold">{maxWarnings}</span> misconducts, the interview will be terminated.
        </p>
      </div>

      <DialogFooter className="mt-6">
        <Button
          onClick={onClose}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition duration-300"
        >
          I Understand
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
  );
};

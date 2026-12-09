import { useRef, useState } from "react";
import { ConfirmationModal } from "../components/ui/ConfirmationModal";

interface ConfirmationOptions {
  message: string;
  confirmText?: string;
  cancelText?: string;
}

export const useConfirmation = () => {
  const [options, setOptions] = useState<ConfirmationOptions | null>(null);

  const resolver = useRef<((confirmed: boolean) => void) | null>(null);

  const confirm = (confirmationOptions: ConfirmationOptions) => {
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve;
      setOptions(confirmationOptions);
    });
  };

  const handleResponse = (confirmed: boolean) => {
    resolver.current?.(confirmed);
    resolver.current = null;
    setOptions(null);
  };

  const confirmationModal = (
    <ConfirmationModal
      isOpen={options !== null}
      message={options?.message ?? ""}
      confirmText={options?.confirmText}
      cancelText={options?.cancelText}
      onConfirm={() => handleResponse(true)}
      onCancel={() => handleResponse(false)}
    />
  );

  return { confirm, confirmationModal };
};
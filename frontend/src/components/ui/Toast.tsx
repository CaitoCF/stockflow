import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, CircleAlert, X } from "lucide-react";

type ToastType = "success" | "error";

interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  notifySuccess: (message: string) => void;
  notifyError: (message: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toast, setToast] = useState<Toast | null>(null);
  const [isLeaving, setIsLeaving] = useState(false);
  const nextId = useRef(0);

  const showToast = useCallback((message: string, type: ToastType) => {
    nextId.current += 1;
    setIsLeaving(false);

    setToast({
      id: nextId.current,
      message,
      type,
    });
  }, []);

  const notifySuccess = useCallback(
    (message: string) => showToast(message, "success"),
    [showToast],
  );

  const notifyError = useCallback(
    (message: string) => showToast(message, "error"),
    [showToast],
  );

  useEffect(() => {
    if (!toast) return;

    const timeout = window.setTimeout(() => {
      setIsLeaving(true);
    }, 3700);

    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    if (!toast || !isLeaving) return;

    const timeout = window.setTimeout(() => {
      setToast(null);
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [toast, isLeaving]);

  return (
    <ToastContext.Provider value={{ notifySuccess, notifyError }}>
      {children}

      {toast && (
        <div className="fixed right-5 top-5 z-[100] w-[calc(100%-2.5rem)] max-w-sm">
          <div
            key={toast.id}
            role="alert"
            aria-live="assertive"
            className={`flex items-center gap-3 rounded-xl border bg-white px-4 py-4 shadow-lg transition-all duration-300 ease-in-out ${
              toast.type === "success"
                ? "border-green-200"
                : "border-red-200"
            } ${
              isLeaving
                ? "-translate-y-4 pointer-events-none opacity-0"
                : "translate-y-0 opacity-100"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2
                size={22}
                className="shrink-0 text-green-600"
              />
            ) : (
              <CircleAlert
                size={22}
                className="shrink-0 text-red-600"
              />
            )}

            <p className="flex-1 text-sm font-medium text-gray-700">
              {toast.message}
            </p>

            <button
              type="button"
              onClick={() => setIsLeaving(true)}
              className="rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              aria-label="Fechar notificação"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast deve ser utilizado dentro de ToastProvider.");
  }

  return context;
};
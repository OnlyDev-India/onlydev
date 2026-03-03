import { gooeyToast } from "@/components/ui/goey-toaster";

export const toast = {
  error: (message: string, description?: string) => {
    gooeyToast.error(message, description ? { description } : undefined);
  },
  success: (message: string, description?: string) => {
    gooeyToast.success(message, description ? { description } : undefined);
  },
};

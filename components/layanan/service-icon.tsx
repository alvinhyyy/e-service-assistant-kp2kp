import { FileTextIcon, ReceiptIcon, UserCheckIcon } from "lucide-react";

import type { ServiceIconName } from "@/types";

type ServiceIconProps = {
  iconName: ServiceIconName;
  className?: string;
};

export function ServiceIcon({ iconName, className }: ServiceIconProps) {
  switch (iconName) {
    case "file-text":
      return <FileTextIcon aria-hidden="true" className={className} />;
    case "user-check":
      return <UserCheckIcon aria-hidden="true" className={className} />;
    case "receipt":
      return <ReceiptIcon aria-hidden="true" className={className} />;
  }
}

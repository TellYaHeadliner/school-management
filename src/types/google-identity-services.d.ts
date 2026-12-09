export {};

declare global {
  type GoogleCredentialResponse = {
    credential?: string;
    select_by?: string;
  };

  type GoogleIdConfiguration = {
    auto_select?: boolean;
    callback: (response: GoogleCredentialResponse) => void;
    client_id: string;
    ux_mode?: "popup" | "redirect";
  };

  type GoogleButtonConfiguration = {
    logo_alignment?: "left" | "center";
    shape?: "rectangular" | "pill" | "circle" | "square";
    size?: "small" | "medium" | "large";
    text?: "signin_with" | "signup_with" | "continue_with" | "signin";
    theme?: "outline" | "filled_blue" | "filled_black";
    type?: "standard" | "icon";
    width?: number;
  };

  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (configuration: GoogleIdConfiguration) => void;
          renderButton: (parent: HTMLElement, configuration: GoogleButtonConfiguration) => void;
        };
      };
    };
  }
}

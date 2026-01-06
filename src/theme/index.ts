// src/theme/index.ts
import { createSystem, defineConfig, defaultConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
   
    tokens: {
      colors: {
        white: { value: "#FFFFFF" },
        green: { 100: { value: "#C9F8C1" } },
        gray: {
          50: { value: "#F8F9FA" }, 
          500: { value: "#6B7280" }, 
        },

        text: { value: "#0D0D0D" },
        muted: { value: " #808080" },
      },

      radii: {
        md: { value: "8px" }, 
        lg: { value: "16px" }, 
      },

      shadows: {
        md: { value: "0 4px 4px rgba(0,0,0,0.25)" }, 
        buttonSm: { value: "0 1px 2px rgba(16,24,40,0.05)" }, 
      },

      fonts: {
        heading: { value: "Plus Jakarta Sans, sans-serif" }, 
        body: { value: "Inter, sans-serif" }, 
      },
    },

   
    semanticTokens: {
      colors: {
        bg: {
          canvas: { value: "{colors.gray.50}" }, 
          surface: { value: "{colors.white}" }, 
        },
        text: {
          DEFAULT: { value: "#0D0D0D" }, 
          muted: { value: "#808080" },
        },
        primary: { value: "{colors.primary}" }, 
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);

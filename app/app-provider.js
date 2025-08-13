// app/app-provider.js
"use client";

import { createContext, useContext, useState } from "react";
import "@mantine/core/styles.css";
import '@mantine/dates/styles.css';
import '@mantine/notifications/styles.css';
import { createTheme, MantineProvider } from "@mantine/core";
import { Notifications } from '@mantine/notifications';
import Providers from "@/store/Providers";

const theme = createTheme({
  colors: {
    primary: [
      "#fff1e6",
      "#ffe0cc",
      "#ffbf99",
      "#ff9d66",
      "#ff7c33",
      "#ff6900",
      "#e65a00",
      "#cc4d00",
      "#b34000",
      "#993300"
    ],
    secondary: [
      "#f4edf4",
      "#e8d8e8",
      "#d4b3d4",
      "#c087c0",
      "#ab5dab",
      "#a33da1",
      "#923291",
      "#812881",
      "#701f70",
      "#5f165f"
    ]
  },
  primaryColor: "primary",
  components: {
    Button: {
      styles: {
        root: {
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.15)",
          },
        },
      },
    },
    TextInput: {
      styles: {
        input: {
          "&:focus": {
            borderColor: "#ff6900",
            boxShadow: "0 0 0 2px rgba(255, 105, 0, 0.2)",
            outline: "none",
          },
        },
      },
    },
    Select: {
      styles: {
        input: {
          "&:focus": {
            borderColor: "#ff6900",
            boxShadow: "0 0 0 2px rgba(255, 105, 0, 0.2)",
            outline: "none",
          },
        },
      },
    },
    NumberInput: {
      styles: {
        input: {
          "&:focus": {
            borderColor: "#ff6900",
            boxShadow: "0 0 0 2px rgba(255, 105, 0, 0.2)",
            outline: "none",
          },
        },
      },
    },
  },
});

const AppContext = createContext({
  sidebarOpen: false,
  setSidebarOpen: () => {},
});

export default function AppProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Providers>
      <MantineProvider theme={theme} withGlobalStyles withNormalizeCSS>
        <Notifications />
        <AppContext.Provider value={{ sidebarOpen, setSidebarOpen }}>
          {children}
        </AppContext.Provider>
      </MantineProvider>
    </Providers>
  );
}

export const useAppProvider = () => useContext(AppContext);

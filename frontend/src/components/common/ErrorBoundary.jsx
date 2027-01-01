import React from "react";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { tokens } from "/theme";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "An unexpected display error occurred.",
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("MediLens UI error boundary caught:", error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false, errorMessage: "" });
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, errorMessage: "" });
    window.location.href = "/dashboard";
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: tokens.bg,
          p: 3,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            maxWidth: 480,
            width: "100%",
            p: { xs: 3.5, sm: 4.5 },
            borderRadius: 4,
            border: `1px solid ${tokens.border}`,
            boxShadow: tokens.shadowMd,
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              width: 56,
              height: 56,
              mx: "auto",
              mb: 2.5,
              borderRadius: 3,
              bgcolor: tokens.abnormalTint,
              color: tokens.abnormal,
              display: "grid",
              placeItems: "center",
            }}
          >
            <AlertTriangle size={26} />
          </Box>

          <Typography
            variant="h5"
            sx={{
              fontFamily: tokens.fontDisplay,
              fontWeight: 600,
              color: tokens.navyDeep,
            }}
          >
            Something interrupted this view
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: tokens.inkMuted, mt: 1.25, lineHeight: 1.65 }}
          >
            Your saved reports and account data are completely safe. Try
            reloading the page or returning to your dashboard.
          </Typography>

          {this.state.errorMessage && (
            <Box
              sx={{
                mt: 2.25,
                p: 1.5,
                borderRadius: 2,
                bgcolor: tokens.bg,
                border: `1px solid ${tokens.borderSubtle}`,
                fontFamily: tokens.fontMono,
                fontSize: "0.75rem",
                color: tokens.inkSoft,
                wordBreak: "break-word",
              }}
            >
              {this.state.errorMessage}
            </Box>
          )}

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.25}
            useFlexGap
            sx={{ justifyContent: "center", mt: 3 }}
          >
            <Button
              variant="contained"
              color="secondary"
              startIcon={<RotateCcw size={16} />}
              onClick={this.handleReload}
            >
              Reload page
            </Button>
            <Button
              variant="outlined"
              startIcon={<Home size={16} />}
              onClick={this.handleGoHome}
              sx={{ color: tokens.navy, borderColor: tokens.border }}
            >
              Dashboard
            </Button>
          </Stack>
        </Paper>
      </Box>
    );
  }
}

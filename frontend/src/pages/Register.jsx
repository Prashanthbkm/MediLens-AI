import { useEffect, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  Divider,
  Stack,
} from "@mui/material";

import { Visibility, VisibilityOff } from "@mui/icons-material";
import { ArrowLeft, CheckCircle2, FileText, LockKeyhole, Sparkles } from "lucide-react";

import BrandMark from "../components/common/BrandMark";
import { useAuth } from "../context/AuthContext";
import {
  BACKEND_UNCONFIGURED_MESSAGE,
  IS_BACKEND_CONFIGURED,
  getGoogleOAuthUrl,
  wakeBackend,
} from "../services/config";
import { tokens } from "/theme";

const GoogleIcon = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [oauthRedirecting, setOauthRedirecting] = useState(false);

  // Quietly wake Render free-tier backend on arrival
  useEffect(() => {
    wakeBackend();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!IS_BACKEND_CONFIGURED) {
      setError(BACKEND_UNCONFIGURED_MESSAGE);
      return;
    }

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await register({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      });

      navigate("/login", {
        replace: true,
        state: { message: "Account created successfully. Please sign in." },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    setError("");
    const oauthUrl = getGoogleOAuthUrl();
    if (!oauthUrl) {
      setError(BACKEND_UNCONFIGURED_MESSAGE);
      return;
    }
    setOauthRedirecting(true);
    window.location.href = oauthUrl;
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", lg: "1.05fr 1fr" },
        bgcolor: tokens.bg,
      }}
    >
      {/* Left luxury brand panel (desktop) */}
      <Box
        sx={{
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          p: 6,
          position: "relative",
          overflow: "hidden",
          background: `linear-gradient(155deg, ${tokens.navyDeep} 0%, ${tokens.navy} 60%, #0D3A46 100%)`,
          color: "#FFFFFF",
        }}
      >
        <Box
          className="aurora-drift"
          sx={{
            position: "absolute",
            top: "-15%",
            right: "-15%",
            width: 460,
            height: 460,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(20,163,155,0.22) 0%, transparent 68%)",
            pointerEvents: "none",
          }}
        />
        <Box
          className="aurora-drift-slow"
          sx={{
            position: "absolute",
            bottom: "-18%",
            left: "-10%",
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(184,150,90,0.14) 0%, transparent 68%)",
            pointerEvents: "none",
          }}
        />

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <BrandMark to="/" inverted subtitle="Medical report intelligence" />
        </Box>

        <Box sx={{ position: "relative", zIndex: 1, maxWidth: 460 }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 1.5,
              py: 0.5,
              mb: 3,
              borderRadius: 999,
              bgcolor: "rgba(20,163,155,0.16)",
              border: "1px solid rgba(20,163,155,0.32)",
              color: "#7CE0D8",
              fontSize: "0.75rem",
              fontWeight: 600,
            }}
          >
            <Sparkles size={13} /> Free Educational Workspace
          </Box>

          <Typography
            sx={{
              fontFamily: tokens.fontDisplay,
              fontSize: 42,
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
            }}
          >
            Build your personal laboratory history.
          </Typography>

          <Typography sx={{ mt: 2.5, color: "rgba(255,255,255,0.7)", lineHeight: 1.75 }}>
            Organize PDF reports, verify extracted values, visualize compatible
            health trends, and ask grounded AI questions anytime.
          </Typography>

          <Box className="gold-rule" sx={{ my: 4 }} />

          <Stack spacing={2}>
            {[
              { icon: FileText, text: "Digital PDF extraction with Tesseract OCR fallback" },
              { icon: CheckCircle2, text: "Side-by-side manual review preserving originals" },
              { icon: LockKeyhole, text: "User-scoped privacy — delete reports anytime" },
            ].map(({ icon: Icon, text }) => (
              <Stack key={text} direction="row" spacing={1.5} useFlexGap sx={{ alignItems: "center" }}>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: 1.5,
                    bgcolor: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: tokens.tealBright,
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={15} />
                </Box>
                <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.82)" }}>
                  {text}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>

        <Typography variant="caption" sx={{ position: "relative", zIndex: 1, color: "rgba(255,255,255,0.48)" }}>
          © {new Date().getFullYear()} MediLens AI · Educational use only
        </Typography>
      </Box>

      {/* Right form panel */}
      <Box
        component="main"
        className="page-reveal"
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          p: { xs: 2.5, sm: 4, md: 6 },
          background: {
            xs: `radial-gradient(circle at 80% 10%, ${tokens.tealTint} 0%, transparent 45%), ${tokens.bg}`,
            lg: tokens.surface,
          },
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 440 }}>
          <Box sx={{ mb: { xs: 2.5, lg: 2.5 } }}>
            <Button
              component={RouterLink}
              to="/"
              size="small"
              startIcon={<ArrowLeft size={15} />}
              sx={{
                color: tokens.inkMuted,
                mb: { xs: 2, lg: 1.5 },
                px: 1,
                "&:hover": { bgcolor: tokens.bg, color: tokens.navy },
              }}
            >
              Back to home
            </Button>

            <Box sx={{ display: { xs: "block", lg: "none" }, mb: 2 }}>
              <BrandMark to="/" subtitle="Medical report intelligence" />
            </Box>
          </Box>

          <Box
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: 4,
              bgcolor: tokens.surface,
              border: { xs: `1px solid ${tokens.border}`, lg: "none" },
              boxShadow: { xs: tokens.shadowMd, lg: "none" },
            }}
          >
            <Typography
              component="h1"
              sx={{
                fontFamily: tokens.fontDisplay,
                fontSize: { xs: 28, sm: 32 },
                fontWeight: 600,
                color: tokens.navyDeep,
                letterSpacing: "-0.02em",
              }}
            >
              Create your account
            </Typography>

            <Typography sx={{ color: tokens.inkMuted, mt: 0.75, mb: 3 }}>
              Join MediLens AI to organize and understand your reports.
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2.5 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Typography variant="body2" sx={{ fontWeight: 600, color: tokens.ink, mb: 0.75 }}>
                Full name
              </Typography>
              <TextField
                fullWidth
                placeholder="Enter your full name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                autoComplete="name"
                sx={{ mb: 2 }}
              />

              <Typography variant="body2" sx={{ fontWeight: 600, color: tokens.ink, mb: 0.75 }}>
                Email address
              </Typography>
              <TextField
                fullWidth
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                sx={{ mb: 2 }}
              />

              <Typography variant="body2" sx={{ fontWeight: 600, color: tokens.ink, mb: 0.75 }}>
                Password
              </Typography>
              <TextField
                fullWidth
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                helperText="Minimum 8 characters"
                sx={{ mb: 2 }}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          aria-label="Toggle password visibility"
                          size="small"
                          sx={{ color: tokens.inkSoft }}
                        >
                          {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                  formHelperText: {
                    sx: { fontSize: "0.72rem", color: tokens.inkSoft, ml: 0.5 },
                  },
                }}
              />

              <Typography variant="body2" sx={{ fontWeight: 600, color: tokens.ink, mb: 0.75 }}>
                Confirm password
              </Typography>
              <TextField
                fullWidth
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                sx={{ mb: 3 }}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          edge="end"
                          aria-label="Toggle confirm password visibility"
                          size="small"
                          sx={{ color: tokens.inkSoft }}
                        >
                          {showConfirmPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Button
                fullWidth
                type="submit"
                variant="contained"
                color="secondary"
                size="large"
                className="btn-sheen"
                disabled={loading}
                sx={{ py: 1.35 }}
              >
                {loading ? "Creating account…" : "Create account"}
              </Button>
            </Box>

            <Divider sx={{ my: 2.75 }}>
              <Typography variant="caption" sx={{ color: tokens.inkSoft, px: 1 }}>
                OR
              </Typography>
            </Divider>

            <Button
              variant="outlined"
              fullWidth
              size="large"
              disabled={oauthRedirecting || loading}
              onClick={handleGoogleRegister}
              startIcon={
                oauthRedirecting ? (
                  <CircularProgress size={16} sx={{ color: tokens.teal }} />
                ) : (
                  <GoogleIcon />
                )
              }
              sx={{
                py: 1.25,
                borderColor: tokens.border,
                color: tokens.navy,
                bgcolor: "#FFFFFF",
                "&:hover": { borderColor: tokens.teal, bgcolor: tokens.bg },
              }}
            >
              {oauthRedirecting ? "Connecting to MediLens…" : "Sign up with Google"}
            </Button>

            <Typography
              variant="body2"
              sx={{ textAlign: "center", mt: 3, color: tokens.inkMuted }}
            >
              Already have an account?{" "}
              <Box
                component={RouterLink}
                to="/login"
                sx={{
                  color: tokens.teal,
                  fontWeight: 600,
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Sign in
              </Box>
            </Typography>
          </Box>

          <Typography
            variant="caption"
            sx={{
              display: "block",
              textAlign: "center",
              color: tokens.inkSoft,
              mt: 2.5,
              lineHeight: 1.6,
            }}
          >
            By creating an account you agree to use MediLens AI for educational purposes only.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

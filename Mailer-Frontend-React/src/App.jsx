import {
  Container,
  Typography,
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  CircularProgress,
  Paper,
  Divider,
  Fade,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import EmailIcon from "@mui/icons-material/Email";

import axios from "axios";
import { useState } from "react";

function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [generatedReply, setGeneratedReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/email/generate",
        {
          emailContent,
          tone,
        }
      );

      setGeneratedReply(
        typeof response.data === "string"
          ? response.data
          : JSON.stringify(response.data)
      );
    } catch (error) {
      setError("Failed to generate email reply. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right top, #0f172a, #111827, #1e293b)",
        py: 6,
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={10}
          sx={{
            p: 5,
            borderRadius: 5,
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(10px)",
            color: "white",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mb: 1,
            }}
          >
            <EmailIcon sx={{ fontSize: 40, color: "#60a5fa" }} />

            <Typography variant="h3" fontWeight="bold">
              AI Email Reply Generator
            </Typography>
          </Box>

          <Typography
            variant="body1"
            sx={{
              color: "#cbd5e1",
              mb: 4,
            }}
          >
            Generate professional AI-powered email replies instantly.
          </Typography>

          <Divider
            sx={{
              mb: 4,
              borderColor: "rgba(255,255,255,0.1)",
            }}
          />

          {/* Email Input */}
          <TextField
            fullWidth
            multiline
            rows={8}
            variant="outlined"
            label="Paste Original Email"
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            sx={{
              mb: 3,
              "& .MuiOutlinedInput-root": {
                color: "white",
                borderRadius: 3,
              },
              "& .MuiInputLabel-root": {
                color: "#cbd5e1",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#475569",
              },
            }}
          />

          {/* Tone Selection */}
          <FormControl
            fullWidth
            sx={{
              mb: 4,
            }}
          >
            <InputLabel sx={{ color: "#cbd5e1" }}>
              Select Tone
            </InputLabel>

            <Select
              value={tone}
              label="Select Tone"
              onChange={(e) => setTone(e.target.value)}
              sx={{
                color: "white",
                borderRadius: 3,

                ".MuiOutlinedInput-notchedOutline": {
                  borderColor: "#475569",
                },

                ".MuiSvgIcon-root": {
                  color: "white",
                },
              }}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="professional">Professional</MenuItem>
              <MenuItem value="friendly">Friendly</MenuItem>
              <MenuItem value="casual">Casual</MenuItem>
            </Select>
          </FormControl>

          {/* Generate Button */}
          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={handleSubmit}
            disabled={!emailContent || loading}
            startIcon={
              !loading && <AutoAwesomeIcon />
            }
            sx={{
              py: 1.6,
              borderRadius: 3,
              fontSize: "1rem",
              fontWeight: "bold",
              textTransform: "none",
              background:
                "linear-gradient(to right, #2563eb, #7c3aed)",

              "&:hover": {
                background:
                  "linear-gradient(to right, #1d4ed8, #6d28d9)",
              },
            }}
          >
            {loading ? (
              <CircularProgress size={24} sx={{ color: "white" }} />
            ) : (
              "Generate Reply"
            )}
          </Button>

          {/* Error */}
          {error && (
            <Typography
              color="error"
              sx={{
                mt: 3,
                fontWeight: 500,
              }}
            >
              {error}
            </Typography>
          )}

          {/* Generated Reply */}
          {generatedReply && (
            <Fade in={generatedReply}>
              <Box sx={{ mt: 5 }}>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  sx={{ mb: 2 }}
                >
                  Generated Reply
                </Typography>

                <TextField
                  fullWidth
                  multiline
                  rows={10}
                  variant="outlined"
                  value={generatedReply}
                  inputProps={{ readOnly: true }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      color: "white",
                      borderRadius: 3,
                    },
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#475569",
                    },
                  }}
                />

                <Button
                  variant="outlined"
                  startIcon={<ContentCopyIcon />}
                  sx={{
                    mt: 3,
                    borderRadius: 3,
                    textTransform: "none",
                    color: "#93c5fd",
                    borderColor: "#60a5fa",

                    "&:hover": {
                      borderColor: "#93c5fd",
                      background: "rgba(255,255,255,0.05)",
                    },
                  }}
                  onClick={() =>
                    navigator.clipboard.writeText(generatedReply)
                  }
                >
                  Copy to Clipboard
                </Button>
              </Box>
            </Fade>
          )}
        </Paper>
      </Container>
    </Box>
  );
}

export default App;
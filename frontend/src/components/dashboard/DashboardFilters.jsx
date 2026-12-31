import {
  Box,
  Button,
  MenuItem,
  TextField,
  InputAdornment,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import { tokens } from "/theme";

const DashboardFilters = ({
  searchValue = "",
  onSearchChange,
  statusValue = "ALL",
  onStatusChange,
  onReset,
}) => {
  const handleReset = () => {
    onSearchChange?.("");
    onStatusChange?.("ALL");
    onReset?.();
  };

  return (
    <Box
      sx={{
        width: "100%",
        p: 2,
        border: `1px solid ${tokens.border}`,
        borderRadius: 3.5,
        bgcolor: tokens.surface,
        boxShadow: tokens.shadowXs,
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        useFlexGap
        sx={{ alignItems: { xs: "stretch", sm: "center" } }}
      >
        <TextField
          fullWidth
          size="small"
          placeholder="Search reports by name or status…"
          value={searchValue}
          onChange={(event) => onSearchChange?.(event.target.value)}
          sx={{ flex: 1 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          select
          size="small"
          value={statusValue}
          onChange={(event) => onStatusChange?.(event.target.value)}
          sx={{ minWidth: { xs: "100%", sm: 200 } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <FilterListIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            },
          }}
        >
          <MenuItem value="ALL">All reports</MenuItem>
          <MenuItem value="COMPLETED">Completed</MenuItem>
          <MenuItem value="PROCESSING">Processing</MenuItem>
          <MenuItem value="FAILED">Failed</MenuItem>
          <MenuItem value="PENDING">Pending</MenuItem>
        </TextField>

        <Button
          variant="outlined"
          color="inherit"
          startIcon={<RestartAltIcon />}
          onClick={handleReset}
          sx={{
            whiteSpace: "nowrap",
            minHeight: 40,
            borderColor: tokens.border,
            color: tokens.inkMuted,
            "&:hover": {
              borderColor: tokens.teal,
              color: tokens.tealDark,
              bgcolor: tokens.tealTint,
            },
          }}
        >
          Reset
        </Button>
      </Stack>
    </Box>
  );
};

export default DashboardFilters;

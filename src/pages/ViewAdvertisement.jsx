import React, { useEffect, useState } from "react";
import {
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Avatar,
  Box,
  TableContainer,
  IconButton,
  Alert,
  Chip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

const ViewAdvertisement = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const baseURL = import.meta.env.VITE_API_URL; // e.g., https://uat.couplegirl.com/api
  const token = localStorage.getItem("token");

  // Fetch advertisements
  useEffect(() => {
    const fetchAds = async () => {
      if (!token) {
        setError("No token found. Please login again.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${baseURL}/todayAdvertise`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        if (!response.ok)
          throw new Error(`Failed to fetch ads: ${response.status}`);
        const data = await response.json();
        setAds(data.advertisement || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load advertisements.");
      } finally {
        setLoading(false);
      }
    };

    fetchAds();
  }, [baseURL, token]);

  const handleEdit = (id) => {
    navigate(`/advertisement/edit/${id}`);
  };

  // Soft delete (removes from UI only)
  const handleDelete = (id) => {
    if (
      window.confirm(
        "Are you sure you want to remove this advertisement from the list?"
      )
    ) {
      setAds((prev) => prev.filter((ad) => ad.id !== id));
      alert("Advertisement removed from the list (soft delete).");
    }
  };

  const formatDateDMY = (dateStr) => {
    if (!dateStr) return "—";
    const date = new Date(dateStr);
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${date.getFullYear()}`;
  };

  if (loading) return <Loader />;

  return (
    <Box sx={{ width: "100%", height: "70%", p: 0 }}>
      <Typography variant="h6" fontWeight="bold" mb={1}>
        All Advertisements
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <TableContainer
        component={Paper}
        sx={{ minWidth: 1200, maxHeight: "70vh", overflowY: "auto" }}
      >
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {[
                "ID",
                "Title",
                "Image",
                "Active Date",
                "Preference",
                "Status",
                "Actions",
              ].map((label) => (
                <TableCell
                  key={label}
                  sx={{
                    position: "sticky",
                    top: 0,
                    backgroundColor: "lightgray",
                    fontWeight: "bold",
                  }}
                >
                  {label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {ads.length > 0 ? (
              ads.map((ad, index) => (
                <TableRow key={ad.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{ad.title || "Untitled"}</TableCell>
                  <TableCell>
                    {ad.image ? (
                      <Avatar
                        src={ad.image}
                        variant="rounded"
                        sx={{ width: 60, height: 60 }}
                      />
                    ) : (
                      "No image"
                    )}
                  </TableCell>
                  <TableCell>{formatDateDMY(ad.active_date)}</TableCell>
                  <TableCell>{ad.preference || "—"}</TableCell>
                  <TableCell>
                    {ad.is_active ? (
                      <Chip label="Active" color="success" size="small" />
                    ) : (
                      <Chip label="Inactive" color="error" size="small" />
                    )}
                  </TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => handleEdit(ad.id)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(ad.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No advertisements found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ViewAdvertisement;
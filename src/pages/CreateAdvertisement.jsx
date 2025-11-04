import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Grid,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const CreateAdvertisement = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const baseURL = import.meta.env.VITE_API_URL;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setImage(selectedFile);
      setPreviewImage(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    if (image) data.append("image", image);

    try {
      const res = await fetch(`${baseURL}/advertisement`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSuccess("Advertisement created successfully!");
        setTimeout(() => navigate("/advertisement/list"), 1000);
        setFormData({ title: "", description: "" });
        setImage(null);
        setPreviewImage(null);
      } else {
        setError(result.message || "Failed to create advertisement.");
      }
    } catch {
      setError("Something went wrong.");
    }
  };

  return (
    <Box sx={{ width: "70%", height: "80%", p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={0}>
        Create Advertisement
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Box component="form" onSubmit={handleSubmit} encType="multipart/form-data">
        <Grid container spacing={0}>
          <Grid size={12}>
            <TextField
              label="Advertisement Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />
          </Grid>

          <Grid size={12}>
            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              margin="normal"
            />
          </Grid>

          <Grid size={12}>
            <input type="file" accept="image/*" onChange={handleFileChange} />
          </Grid>

          {previewImage && (
            <Grid size={12}>
              <img
                src={previewImage}
                alt="Preview"
                style={{
                  width: "75px",
                  height: "75px",
                  objectFit: "cover",
                  borderRadius: 4,
                  marginTop: 4,
                }}
              />
            </Grid>
          )}

          <Grid size={12} display="flex" justifyContent="flex-end">
            <Button type="submit" variant="contained" color="primary">
              Save
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default CreateAdvertisement;
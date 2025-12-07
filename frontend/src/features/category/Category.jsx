import React, { useEffect, useState } from "react";
import { axiosi } from "../../config/axios";
import { Navbar } from "../navigation/components/Navbar";
import {
  Button,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

function Category() {
  const [categories, setCategories] = useState([]);
  const [fetching, setFetching] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm")); // For smaller screens

  // ✅ CREATE CATEGORY
  const handleCreateCategory = async (data) => {
    try {
      await axiosi.post("/categories/", { name: data.name });
      toast.success("✅ Category created successfully!");
      reset(); // Clear the form
      fetchCategories(); // Refresh the list
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to create category");
    }
  };

  // ✅ FETCH ALL CATEGORIES
  const fetchCategories = async () => {
    try {
      setFetching(true);
      const res = await axiosi.get("/categories/");
      setCategories(res.data || []);
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to fetch categories");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <>
      <Navbar />

      <Stack
        p={isSmallScreen ? "16px" : "0 24px"}
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
        minHeight="calc(100vh - 64px)" // Adjust height considering Navbar
        bgcolor="#fafafa"
        width="100vw"
        sx={{
          overflowX: "hidden",
        }}
      >
        <Stack
          width={isSmallScreen ? "100%" : "min(800px, 90%)"} // Responsive width
          rowGap={isSmallScreen ? 4 : 6}
          mt={isSmallScreen ? 4 : 6}
          mb={6}
          direction={isSmallScreen ? "column" : "row"}
          spacing={isSmallScreen ? 0 : 4} // Spacing between the two cards
          alignItems="flex-start" // Align items at the start for two-column layout
          sx={{
            width: "100%",
            maxWidth: "100%",
            boxSizing: "border-box",
            overflowX: "auto",
          }}
        >
          {/* ✅ CREATE CARD */}
          <Stack
            component="form"
            noValidate
            onSubmit={handleSubmit(handleCreateCategory)}
            flex={1} // Takes available space in row direction
            bgcolor="white"
            borderRadius="16px"
            boxShadow="0px 4px 12px rgba(0, 0, 0, 0.05)"
            p={isSmallScreen ? 4 : 6}
            border="1px solid #e0e0e0"
            rowGap={3}
            sx={{
              minWidth: 0,
            }}
          >
            <Typography variant="h5" fontWeight={600} gutterBottom textAlign="center">
              Create Category
            </Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center" mb={2}>
              Add a new category for your store
            </Typography>

            <TextField
              label="Category Name"
              variant="outlined"
              fullWidth
              {...register("name", { required: "Category name is required" })}
              error={!!errors.name}
              helperText={errors.name?.message}
            />

            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              sx={{ py: 1.5, textTransform: "none", fontWeight: 600 }}
            >
              {isSubmitting ? "Creating..." : "Create Category"}
            </Button>
          </Stack>

          {/* ✅ CATEGORY LIST */}
          <Stack
            flex={1} // Takes available space in row direction
            bgcolor="white"
            borderRadius="16px"
            boxShadow="0px 4px 12px rgba(0, 0, 0, 0.05)"
            p={isSmallScreen ? 4 : 6}
            border="1px solid #e0e0e0"
            rowGap={3}
            sx={{
              minWidth: 0,
            }}
          >
            <Typography variant="h5" fontWeight={600} gutterBottom>
              All Categories
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Manage your existing categories
            </Typography>

            {/* The ul list gets overflow handling */}
            <Stack
              overflow="hidden"
              sx={{
                overflowY: "auto",
                overflowX: "hidden",
                maxHeight: "300px",
                pr: 1,
                // Prevents horizontal scroll if long category name
                wordBreak: "break-word",
              }}
            >
              {fetching ? (
                <Typography color="text.secondary">Loading...</Typography>
              ) : categories.length === 0 ? (
                <Typography color="text.secondary">No categories found.</Typography>
              ) : (
                <Stack
                  component="ul"
                  spacing={2}
                  sx={{
                    listStyle: "none",
                    p: 0,
                    m: 0,
                  }}
                >
                  {categories.map((cat, index) => (
                    <Stack
                      key={cat._id || index}
                      component="li"
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      sx={{
                        px: 3,
                        py: 2,
                        border: "1px solid #e0e0e0",
                        borderRadius: "8px",
                        overflow: "hidden",
                        minWidth: 0,
                        "&:hover": {
                          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.05)",
                          transition: "box-shadow 0.2s ease-in-out",
                        },
                      }}
                    >
                      <Typography
                        variant="body1"
                        fontWeight={500}
                        sx={{
                          wordBreak: "break-word",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                          flex: 1,
                          minWidth: 0,
                        }}
                        title={cat.name}
                      >
                        {cat.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.disabled"
                        sx={{ flexShrink: 0, marginLeft: 2 }}
                      >
                        #{index + 1}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              )}
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </>
  );
}

export default Category;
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

function Brand() {
  const [brands, setBrands] = useState([]);
  const [fetching, setFetching] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  // ✅ CREATE BRAND
  const handleCreateBrand = async (data) => {
    try {
      await axiosi.post("/brands/", { name: data.name });
      toast.success("✅ Brand created successfully!");
      reset();
      fetchBrands();
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to create brand");
    }
  };

  // ✅ FETCH ALL BRANDS
  const fetchBrands = async () => {
    try {
      setFetching(true);
      const res = await axiosi.get("/brands/");
      setBrands(res.data || []);
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to fetch brands");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  return (
    <>
      <Navbar />

      <Stack
        p={isSmallScreen ? "16px" : "0 24px"}
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
        minHeight="calc(100vh - 64px)"
        bgcolor="#fafafa"
        width="100vw"
        sx={{
          overflowX: "hidden",
        }}
      >
        <Stack
          width={isSmallScreen ? "100%" : "min(800px, 90%)"}
          rowGap={isSmallScreen ? 4 : 6}
          mt={isSmallScreen ? 4 : 6}
          mb={6}
          direction={isSmallScreen ? "column" : "row"}
          spacing={isSmallScreen ? 0 : 4}
          alignItems="flex-start"
          sx={{
            width: "100%",
            maxWidth: "100%",
            boxSizing: "border-box",
            overflowX: "auto",
          }}
        >
          {/* ✅ CREATE BRAND CARD */}
          <Stack
            component="form"
            noValidate
            onSubmit={handleSubmit(handleCreateBrand)}
            flex={1}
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
            <Typography variant="h5" fontWeight={600} textAlign="center">
              Create Brand
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
              mb={2}
            >
              Add a new brand for your store
            </Typography>

            <TextField
              label="Brand Name"
              variant="outlined"
              fullWidth
              {...register("name", { required: "Brand name is required" })}
              error={!!errors.name}
              helperText={errors.name?.message}
            />

            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              sx={{ py: 1.5, textTransform: "none", fontWeight: 600 }}
            >
              {isSubmitting ? "Creating..." : "Create Brand"}
            </Button>
          </Stack>

          {/* ✅ BRAND LIST */}
          <Stack
            flex={1}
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
            <Typography variant="h5" fontWeight={600}>
              All Brands
            </Typography>

            <Typography variant="body2" color="text.secondary" mb={2}>
              Manage your existing brands
            </Typography>

            <Stack
              overflow="hidden"
              sx={{
                overflowY: "auto",
                overflowX: "hidden",
                maxHeight: "300px",
                pr: 1,
                wordBreak: "break-word",
              }}
            >
              {fetching ? (
                <Typography color="text.secondary">Loading...</Typography>
              ) : brands.length === 0 ? (
                <Typography color="text.secondary">No brands found.</Typography>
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
                  {brands.map((brand, index) => (
                    <Stack
                      key={brand._id || index}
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
                        title={brand.name}
                      >
                        {brand.name}
                      </Typography>
                      <Typography variant="caption" color="text.disabled" sx={{ flexShrink: 0, marginLeft: 2 }}>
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

export default Brand;

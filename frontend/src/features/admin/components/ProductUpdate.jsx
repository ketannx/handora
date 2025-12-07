import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  clearSelectedProduct,
  fetchProductByIdAsync,
  resetProductUpdateStatus,
  selectProductUpdateStatus,
  selectSelectedProduct,
  updateProductByIdAsync,
} from "../../products/ProductSlice";
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { selectBrands } from "../../brands/BrandSlice";
import { selectCategories } from "../../categories/CategoriesSlice";
import { toast } from "react-toastify";

export const ProductUpdate = () => {
  const { register, handleSubmit, getValues, reset } = useForm();
  const { id } = useParams();
  const dispatch = useDispatch();
  const selectedProduct = useSelector(selectSelectedProduct);
  const brands = useSelector(selectBrands);
  const categories = useSelector(selectCategories);
  const productUpdateStatus = useSelector(selectProductUpdateStatus);
  const navigate = useNavigate();
  const theme = useTheme();
  const is1100 = useMediaQuery(theme.breakpoints.down(1100));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  // Load product into form
  useEffect(() => {
    if (id) dispatch(fetchProductByIdAsync(id));
  }, [id, dispatch]);

  useEffect(() => {
    if (selectedProduct) {
      reset({
        title: selectedProduct.title,
        brand: selectedProduct.brand?._id,
        category: selectedProduct.category?._id,
        description: selectedProduct.description,
        price: selectedProduct.price,
        discountPercentage: selectedProduct.discountPercentage,
        stockQuantity: selectedProduct.stockQuantity,
        thumbnail: selectedProduct.thumbnail,
        image0: selectedProduct.images?.[0] || "",
        image1: selectedProduct.images?.[1] || "",
        image2: selectedProduct.images?.[2] || "",
        image3: selectedProduct.images?.[3] || "",
      });
    }
  }, [selectedProduct, reset]);

  // After update status
  useEffect(() => {
    if (productUpdateStatus === "fulfilled") {
      toast.success("Product Updated Successfully");
      navigate("/admin/dashboard");
    } else if (productUpdateStatus === "rejected") {
      toast.error("Error updating product, try again later");
    }
  }, [productUpdateStatus, navigate]);

  // Reset on unmount
  useEffect(() => {
    return () => {
      dispatch(clearSelectedProduct());
      dispatch(resetProductUpdateStatus());
    };
  }, [dispatch]);

  // Manual update handler with preventDefault
  const handleProductUpdate = (e) => {
    e.preventDefault();

    const data = getValues();
    const productUpdate = {
      ...data,
      images: [data.image0, data.image1, data.image2, data.image3].filter((img) => img.trim() !== ""),
    };

    delete productUpdate.image0;
    delete productUpdate.image1;
    delete productUpdate.image2;
    delete productUpdate.image3;

    dispatch(updateProductByIdAsync({ id, productData: productUpdate }));
  };

  if (!selectedProduct) {
    return (
      <Stack p={"40px"} justifyContent={"center"} alignItems={"center"}>
        <Typography variant="h6">Loading product...</Typography>
      </Stack>
    );
  }

  return (
    <Stack p={"0 16px"} justifyContent={"center"} alignItems={"center"} flexDirection={"row"}>
      <Stack
        width={is1100 ? "100%" : "60rem"}
        rowGap={4}
        mt={is480 ? 4 : 6}
        mb={6}
        component={"form"}
        noValidate
        onSubmit={handleSubmit(handleProductUpdate)}
      >
        <Stack rowGap={3}>
          <Stack>
            <Typography variant="h6" fontWeight={400} gutterBottom>
              Title
            </Typography>
            <TextField {...register("title")} />
          </Stack>

          <Stack flexDirection={"row"} columnGap={2}>
            <FormControl fullWidth>
              <InputLabel id="brand-selection">Brand</InputLabel>
              <Select labelId="brand-selection" label="Brand" defaultValue="" {...register("brand")}>
                {brands?.map((brand) => (
                  <MenuItem key={brand._id} value={brand._id}>
                    {brand.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel id="category-selection">Category</InputLabel>
              <Select labelId="category-selection" label="Category" defaultValue="" {...register("category")}>
                {categories?.map((category) => (
                  <MenuItem key={category._id} value={category._id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          <Stack>
            <Typography variant="h6" fontWeight={400} gutterBottom>
              Description
            </Typography>
            <TextField multiline rows={4} {...register("description")} />
          </Stack>

          <Stack flexDirection={"row"} columnGap={2}>
            <Stack flex={1}>
              <Typography variant="h6" fontWeight={400} gutterBottom>
                Price
              </Typography>
              <TextField type="number" {...register("price")} />
            </Stack>

            <Stack flex={1}>
              <Typography variant="h6" fontWeight={400} gutterBottom>
                Discount {is480 ? "%" : "Percentage"}
              </Typography>
              <TextField type="number" {...register("discountPercentage")} />
            </Stack>
          </Stack>

          <Stack>
            <Typography variant="h6" fontWeight={400} gutterBottom>
              Stock Quantity
            </Typography>
            <TextField type="number" {...register("stockQuantity")} />
          </Stack>

          <Stack>
            <Typography variant="h6" fontWeight={400} gutterBottom>
              Thumbnail
            </Typography>
            <TextField {...register("thumbnail")} />
          </Stack>

          <Stack>
            <Typography variant="h6" fontWeight={400} gutterBottom>
              Product Images
            </Typography>
            <Stack rowGap={2}>
              {[0, 1, 2, 3].map((index) => (
                <TextField
                  key={index}
                  {...register(`image${index}`)}
                  placeholder={`Image URL ${index + 1}`}
                />
              ))}
            </Stack>
          </Stack>
        </Stack>

        <Stack flexDirection={"row"} alignSelf={"flex-end"} columnGap={is480 ? 1 : 2}>
          <Button size={is480 ? "medium" : "large"} variant="contained" onClick={handleProductUpdate}>
            Update
          </Button>

          <Button size={is480 ? "medium" : "large"} variant="outlined" color="error" component={Link} to={"/admin/dashboard"}>
            Cancel
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};

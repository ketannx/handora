import SwipeableViews from "react-swipeable-views";
import { autoPlay } from "react-swipeable-views-utils";
import MobileStepper from "@mui/material/MobileStepper";
import { Box, Typography, useTheme } from "@mui/material";
import { useState } from "react";
import { gsap } from "gsap";

const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

export const ProductBanner = ({ images }) => {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = images.length;

  const handleStepChange = (step) => {
    setActiveStep(step);
    gsap.fromTo(
      ".bannerText",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
    );
  };

  const bannersText = [
    {
      title: "Discover Premium Products",
      subtitle: "Top quality items curated just for you.",
    },
    {
      title: "Shop the Latest Trends",
      subtitle: "Stay ahead with the newest arrivals.",
    },
    {
      title: "Exclusive Deals Everyday",
      subtitle: "Save big on top categories daily.",
    },
  ];

  return (
    <>
      <Box
        sx={{
          width: "100%",
          height: "22rem",
          borderRadius: "20px",
          overflow: "hidden",
          position: "relative",
          boxShadow: "0 6px 25px rgba(0,0,0,0.1)",
        }}
      >
        {/* IMAGES */}
        <AutoPlaySwipeableViews
          interval={2000}
          style={{ overflow: "hidden" }}
          width={"100%"}
          height={"100%"}
          axis={theme.direction === "rtl" ? "x-reverse" : "x"}
          index={activeStep}
          onChangeIndex={handleStepChange}
          enableMouseEvents
        >
          {images.map((image, index) => (
            <Box key={index} sx={{ width: "100%", height: "100%" }}>
              {Math.abs(activeStep - index) <= 2 ? (
                <Box
                  component="img"
                  src={image}
                  alt="Banner"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: "brightness(0.7)",
                  }}
                />
              ) : null}
            </Box>
          ))}
        </AutoPlaySwipeableViews>

        {/* OVERLAY TEXT */}
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "8%",
            transform: "translateY(-50%)",
            color: "white",
          }}
          className="bannerText"
        >
          <Typography sx={{ fontSize: "26px", fontWeight: 700 }}>
            {bannersText[activeStep % bannersText.length].title}
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: "15px",
              opacity: 0.9,
              maxWidth: "300px",
              lineHeight: 1.4,
            }}
          >
            {bannersText[activeStep % bannersText.length].subtitle}
          </Typography>
        </Box>
      </Box>

      {/* STEPPER */}
      <div style={{ alignSelf: "center" }}>
        <MobileStepper steps={maxSteps} position="static" activeStep={activeStep} />
      </div>
    </>
  );
};

import React from "react";
import { Typography, Box } from "@mui/material";
import {  MAIN_PAGE_BG } from "@constants/colors";

export default function About() {
  return (
    <Box sx={{ padding: "20px", backgroundColor: MAIN_PAGE_BG }}>
      <Typography variant="h4" gutterBottom>
        About Us
      </Typography>
      <Typography variant="body1" gutterBottom>
        Welcome to Lapnomba Pay! We are a leading payment processing company
        dedicated to providing secure and efficient payment solutions for
        businesses of all sizes. Our mission is to empower merchants with the
        tools they need to accept payments seamlessly and grow their businesses.
      </Typography>
      <Typography variant="body1" gutterBottom>
        At Lapnomba Pay, we understand the importance of reliable payment
        processing. That's why we offer a range of services including credit
        card processing, mobile payments, and online payment gateways. Our team
        is committed to delivering exceptional customer service and support to
        ensure that our clients have a smooth experience with our platform.
      </Typography>
      <Typography variant="body1" gutterBottom>
        We are passionate about innovation and continuously strive to improve
        our services to meet the evolving needs of our customers. Whether you're
        a small business owner or a large enterprise, Lapnomba Pay is here to
        help you succeed in the world of digital payments.
      </Typography>
      <Typography variant="body1" gutterBottom>
        Thank you for choosing Lapnomba Pay as your trusted payment processing
        partner. We look forward to working with you and helping your business
        thrive!
      </Typography>
      {/* Footer supprimé, géré par MainLayout */}
    </Box>
  );
}

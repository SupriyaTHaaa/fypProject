import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Box, CircularProgress, Typography, Button } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Full URL:", window.location.href);

    // parse params from full URL manually since Khalti appends with /?
    const fullUrl = window.location.href;
    const queryString = fullUrl.includes("?")
      ? fullUrl.split("?").slice(1).join("?")
      : "";
    const params = new URLSearchParams(queryString);

    const pidx = params.get("pidx");
    const khaltiStatus = params.get("status");
    const paymentOrderId = searchParams.get("paymentOrderId")?.split("/?")[0]; // clean it

    console.log("pidx:", pidx);
    console.log("status:", khaltiStatus);
    console.log("paymentOrderId:", paymentOrderId);

    if (!pidx) {
      setStatus("failed");
      setMessage("No payment ID found.");
      return;
    }

    if (khaltiStatus && khaltiStatus !== "Completed") {
      setStatus("failed");
      setMessage("Payment not completed. Status: " + khaltiStatus);
      return;
    }

    axios
      .post(
        "http://localhost:8081/api/payment/verify",
        { pidx, paymentOrderId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("jwt")}`,
          },
        },
      )
      .then(({ data }) => {
        console.log("Verify response:", data);
        if (data.success) {
          setStatus("success");
          setMessage(
            "Transaction ID: " + (data.khaltiData?.transaction_id || "N/A"),
          );
        } else {
          setStatus("failed");
          setMessage(data.message || "Verification failed");
        }
      })
      .catch((err) => {
        console.error("Verify error:", err.response?.data);
        setStatus("failed");
        setMessage(
          err.response?.data?.error?.detail ||
            err.response?.data?.error ||
            err.message,
        );
      });
  }, []);

  useEffect(() => {
    const pidx = searchParams.get("pidx");
    const khaltiStatus = searchParams.get("status");

    console.log("Khalti redirect params:", Object.fromEntries(searchParams));

    if (!pidx) {
      setStatus("failed");
      setMessage("No payment ID found.");
      return;
    }

    if (khaltiStatus && khaltiStatus !== "Completed") {
      setStatus("failed");
      setMessage("Payment not completed. Status: " + khaltiStatus);
      return;
    }

    axios
      .post(
        "http://localhost:8081/api/payment/verify",
        {
          pidx,
          paymentOrderId: searchParams.get("paymentOrderId"), 
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("jwt")}`,
          },
        },
      )
      .then(({ data }) => {
        if (data.success) {
          setStatus("success");
          setMessage(
            "Transaction ID: " + (data.khaltiData?.transaction_id || "N/A"),
          );
        } else {
          setStatus("failed");
          setMessage(data.message || "Verification failed");
        }
      })
      .catch((err) => {
        setStatus("failed");
        setMessage(err.response?.data?.error?.detail || err.message);
      });
  }, []);

  return (
    <Box className="flex flex-col items-center justify-center min-h-screen gap-5 p-10">
      {status === "verifying" && (
        <>
          <CircularProgress size={60} />
          <Typography variant="h6">Verifying payment...</Typography>
        </>
      )}
      {status === "success" && (
        <>
          <CheckCircleIcon sx={{ fontSize: 100, color: "green" }} />
          <Typography variant="h4" fontWeight="bold">
            Payment Successful!
          </Typography>
          <Typography color="text.secondary">{message}</Typography>
          <Button
            variant="contained"
            onClick={() => navigate("/account/orders")}
          >
            View My Orders
          </Button>
        </>
      )}
      {status === "failed" && (
        <>
          <ErrorIcon sx={{ fontSize: 100, color: "red" }} />
          <Typography variant="h4" fontWeight="bold">
            Payment Failed
          </Typography>
          <Typography color="text.secondary">{message}</Typography>
          <Button variant="contained" onClick={() => navigate("/cart")}>
            Back to Cart
          </Button>
        </>
      )}
    </Box>
  );
};

export default PaymentSuccess;

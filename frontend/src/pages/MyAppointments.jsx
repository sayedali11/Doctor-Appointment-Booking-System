import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";

const MyAppointments = () => {
  // Stripe hooks
  const stripe = useStripe();
  const elements = useElements();

  // React Router
  const navigate = useNavigate();

  // Global Context values
  const { backendUrl, token, getDoctorsData } = useContext(AppContext);

  // State variables
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Month names for formatting date
  const months = [
    "",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Format appointment date from "day_month_year" to readable format
  const slotDateFormat = (slotDate) => {
    const [day, month, year] = slotDate.split("_");
    return `${day} ${months[Number(month)]} ${year}`;
  };

  // Fetch user appointments from backend
  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/appointments`, {
        headers: { token },
      });
      if (data.success) {
        setAppointments(data.appointments.reverse());
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Cancel an appointment
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/cancel-appointment`,
        { appointmentId },
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message);
        getUserAppointments();
        getDoctorsData(); // Update doctors data after cancellation
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Open payment modal and set selected appointment id
  const handleOpenPaymentModal = (appointmentId) => {
    setSelectedAppointmentId(appointmentId);
    setShowPaymentModal(true);
  };

  // Close payment modal
  const handleClosePaymentModal = () => {
    if (isProcessing) return;
    setShowPaymentModal(false);
    setSelectedAppointmentId(null);
  };

  // Confirm payment using Stripe
  const handleConfirmPayment = async () => {
    if (isProcessing) return;
    setIsProcessing(true);

    try {
      // Request PaymentIntent from backend
      const { data } = await axios.post(
        `${backendUrl}/api/user/payment-stripe`,
        { appointmentId: selectedAppointmentId },
        { headers: { token } }
      );

      if (!data.success) {
        toast.error(data.message);
        setIsProcessing(false);
        return;
      }

      const clientSecret = data.clientSecret;
      const cardElement = elements.getElement(CardElement);

      // Confirm card payment with Stripe
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card: cardElement },
      });

      if (result.error) {
        toast.error(result.error.message);
      } else if (result.paymentIntent.status === "succeeded") {
        // Verify payment on backend after success
        await axios.post(
          `${backendUrl}/api/user/verifyStripe`,
          { paymentIntentId: result.paymentIntent.id },
          { headers: { token } }
        );

        toast.success("Payment successful and verified!");
        handleClosePaymentModal();
        getUserAppointments();
        navigate("/my-appointments"); // Redirect to appointments page
      }
      setIsProcessing(false);
    } catch (error) {
      toast.error(error.message);
      setIsProcessing(false);
    }
  };

  // Styling options for Stripe CardElement
  const CARD_ELEMENT_OPTIONS = {
    style: {
      base: {
        fontSize: "16px",
        color: "#32325d",
        "::placeholder": { color: "#a0aec0" },
      },
      invalid: {
        color: "#fa755a",
      },
    },
  };

  // Load appointments when token changes (user logged in)
  useEffect(() => {
    if (token) {
      getUserAppointments();
    }
  }, [token]);

  return (
    <div>
      <p className="pb-3 mt-12 font-medium text-zinc-700 border-b">
        My appointments
      </p>

      {appointments.map((item, index) => (
        <div
          key={index}
          className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b"
        >
          <div>
            <img
              className="w-32 bg-indigo-50"
              src={item.docData.image}
              alt={item.docData.name}
            />
          </div>

          <div className="flex-1 text-sm text-zinc-600">
            <p className="text-neutral-800 font-semibold">
              {item.docData.name}
            </p>
            <p>{item.docData.speciality}</p>
            <p className="text-zinc-700 font-medium mt-1">Address:</p>
            <p className="text-xs">{item.docData.address.line1}</p>
            <p className="text-xs">{item.docData.address.line2}</p>
            <p className="text-xs mt-1 ">
              <span className="text-sm text-neutral-700 font-medium">
                Date & Time:
              </span>{" "}
              {slotDateFormat(item.slotDate)} | {item.slotTime}
            </p>
          </div>

          <div className="flex flex-col gap-2 justify-end">
            {!item.cancelled && item.payment && !item.isCompleted && (
              <button className="sm:min-w-48 py-2 border rounded text-stone-500 bg-indigo-50">
                Paid
              </button>
            )}

            {!item.cancelled && !item.payment && !item.isCompleted && (
              <button
                onClick={() => handleOpenPaymentModal(item._id)}
                className="text-sm text-stone-500 text-center sm:min-w-48 py-2 hover:bg-primary hover:text-white transition-all duration-300"
              >
                Pay Online
              </button>
            )}

            {!item.cancelled && !item.isCompleted && (
              <button
                onClick={() => cancelAppointment(item._id)}
                className="text-sm text-stone-500 text-center sm:min-w-48 py-2 hover:bg-red-600 hover:text-white transition-all duration-300"
              >
                Cancel appointment
              </button>
            )}

            {item.cancelled && !item.isCompleted && (
              <button className="sm:min-w-48 py-2 border border-red-500 rounded text-red-500">
                Appointment Cancelled
              </button>
            )}

            {item.isCompleted && (
              <button className="sm:min-w-48 py-2 border border-green-500 rounded text-green-500 ">
                Completed
              </button>
            )}
          </div>
        </div>
      ))}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">
              Complete your payment
            </h2>
            <CardElement
              options={{ disableLink: true }}
              className="p-2 border rounded mb-4"
            />
            <div className="flex justify-end gap-4">
              <button
                onClick={handleClosePaymentModal}
                disabled={isProcessing}
                className={`px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded ${
                  isProcessing ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmPayment}
                disabled={isProcessing}
                className={`px-4 py-2 text-sm rounded ${
                  isProcessing
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {isProcessing ? "Processing..." : "Confirm Payment"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAppointments;

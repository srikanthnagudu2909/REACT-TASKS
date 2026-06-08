import { useRef, useState } from "react";

export default function OTPInput() {
  const length = 6;

  const [otp, setOtp] = useState(new Array(length).fill(""));

  const inputRefs = useRef([]);

  function handleChange(value, index) {
    // Only numbers
    if (isNaN(value)) return;

    let newOtp = [...otp];

    // Take only last typed number
    newOtp[index] = value.slice(-1);

    setOtp(newOtp);

    // Move to next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1].focus();
    }
  }

  function handleKeyDown(e, index) {
    // Move back on backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  }

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      {otp.map((digit, index) => (
        <input
          key={index}
          type="text"
          value={digit}
          maxLength={1}
          ref={(el) => (inputRefs.current[index] = el)}
          onChange={(e) => handleChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          style={{
            width: "40px",
            height: "40px",
            textAlign: "center",
            fontSize: "20px",
          }}
        />
      ))}
    </div>
  );
}
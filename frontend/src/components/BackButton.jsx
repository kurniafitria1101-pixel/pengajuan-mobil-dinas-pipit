import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";


function BackButton({ to, label = "Kembali" }) {

    const navigate = useNavigate();

    const [hovered, setHovered] = useState(false);


    return (

        <button
            type="button"

            onClick={() => navigate(to)}

            title={label}

            aria-label={label}

            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}

            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",

                background: hovered ? "#eff6ff" : "white",
                border: hovered ? "1px solid #bfdbfe" : "1px solid #e2e8f0",
                borderRadius: "8px",
                padding: "8px 14px",

                color: hovered ? "#1d4ed8" : "#334155",
                fontSize: "13px",
                fontWeight: "600",
                fontFamily: "inherit",

                cursor: "pointer",
                boxShadow: hovered ? "0 2px 6px rgba(29,78,216,0.10)" : "none",
                transition: "background 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease",

                marginBottom: "16px"
            }}
        >

            <FaArrowLeft size={12} />

            {label}

        </button>

    );

}


export default BackButton;

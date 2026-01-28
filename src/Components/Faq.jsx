import "./Faq.css";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const FAQ_DATA = [
  {
    question: "Frequently asked questions",
    answer:
      "Here you can find answers to the most common questions about bookings, payments, cancellations, and services.",
  },
  {
    question: "Terms of Service",
    answer:
      "By using our platform, you agree to follow our rules, policies, and payment guidelines.",
  },
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-wrapper">

      {FAQ_DATA.map((item, index) => (
        <div
          key={index}
          className={`faq-card ${openIndex === index ? "active" : ""}`}
        >

          <div
            className="faq-header"
            onClick={() => toggle(index)}
          >

            <span>{item.question}</span>

            <FaChevronDown
              className={`faq-icon ${
                openIndex === index ? "rotate" : ""
              }`}
            />

          </div>


          {openIndex === index && (
            <div className="faq-body">
              {item.answer}
            </div>
          )}

        </div>
      ))}

    </div>
  );
}

export default Faq;

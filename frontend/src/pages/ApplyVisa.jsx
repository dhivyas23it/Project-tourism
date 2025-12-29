import { useParams } from "react-router-dom";
import { useState } from "react";
import "./ApplyVisa.css";

function ApplyVisa() {
  const { country } = useParams();
  const [step, setStep] = useState(1);
  const [visaType, setVisaType] = useState("");
  const [documents, setDocuments] = useState({
  passport: null,
  photo: null,
  form: null,
  bank: null,
  itinerary: null,
  cover: null,
  proof: null,
  insurance: null
});
  const [formData, setFormData] = useState({
  fullName: "",
  gender: "",
  dob: "",
  birthPlace: "",
  nationality: "",
  maritalStatus: "",
  passportNumber: "",
  issueDate: "",
  expiryDate: "",
  issuePlace: "",
  address: "",
  phone: "",
  email: "",
  purpose: "",
  destination: "",
  travelDate: "",
  returnDate: "",
  duration: "",
  stayPlace: "",
  expenses: "",
  support: "",
  occupation: "",
  institution: "",
  institutionAddress: "",
  traveledBefore: "",
  visaRefusal: ""
});
  const [paymentMethod, setPaymentMethod] = useState("");
const [paymentData, setPaymentData] = useState({
  cardNumber: "",
  expiry: "",
  cvv: "",
  holder: "",
  bank: "",
  upi: "",
  passport: "",
  dob: "",
  email: "",
  mobile: "",
  reference: ""
});
  const [appointmentData, setAppointmentData] = useState({
  referenceNo: "",
  passportNo: "",
  issueDate: "",
  expiryDate: "",
  fullName: "",
  dob: "",
  nationality: "",
  email: "",
  password: "",
  receiptNo: "",
  mobile: "",
  center: "",
  date: "",
  time: "",
  interviewId: ""
});
  
  const [visaApproved, setVisaApproved] = useState(true);


  const [trackId, setTrackId] = useState("");
  const [showStatus, setShowStatus] = useState(false);


  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  const handleFileUpload = (e, key) => {
  const file = e.target.files[0];
  if (!file) return;

  const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
  const maxSize = 2 * 1024 * 1024; // 2MB

  if (!allowedTypes.includes(file.type)) {
    alert("Only PDF, JPG, or PNG files are allowed");
    return;
  }

  if (file.size > maxSize) {
    alert("File size must be less than 2MB");
    return;
  }

  setDocuments({ ...documents, [key]: file });
};
  const handleChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};

  const handlePaymentChange = (e) => {
  setPaymentData({ ...paymentData, [e.target.name]: e.target.value });
};

 const handleAppointmentChange = (e) => {
  setAppointmentData({
    ...appointmentData,
    [e.target.name]: e.target.value
  });
};


  return (
    <div className="apply-visa-page">
      <h1>Apply Visa with EliteVoyage</h1>
      {/* <p className="subtitle">Country: <strong>{country}</strong></p> */}

      {/* STEP 1 */}
      {step === 1 && (
        <div className="step-card">
          <h2>Step 1: Choose Visa Type</h2>

          <div className="options">
            {["Tourist", "Student", "Work", "Family / Dependent"].map(type => (
              <label key={type} className="radio-option">
                <input
                  type="radio"
                  name="visaType"
                  value={type}
                  onChange={(e) => setVisaType(e.target.value)}
                />
                {type}
              </label>
            ))}
          </div>

          <button
            className="next-btn"
            // disabled={!visaType}
            onClick={nextStep}
          >
            Next →
          </button>
        </div>
      )}

      {/* STEP 2
      {step === 2 && (
        <div className="step-card">
          <h2>Step 2: Country Requirements</h2>
          <ul>
            <li>Visa fees vary by country</li>
            <li>Processing time differs (7–30 days)</li>
            <li>Interview may be required</li>
          </ul>
          <p className="warning">
            ⚠️ Always cross-check official embassy websites
          </p>

          <div className="nav-btns">
            <button onClick={prevStep}>← Back</button>
            <button className="next-btn" onClick={nextStep}>
              Next →
            </button>
          </div>
        </div>
      )} */}

      {/* STEP 2 */}
{step === 2 && (
  <div className="step-card">
    <h2>Step 2: Upload Required Documents</h2>
    <p className="subtitle">
      Upload documents (PDF / JPG / PNG • Max 2MB each)
    </p>

    <div className="upload-list">
      <UploadItem label="Valid Passport (6+ months)" file={documents.passport}
        onUpload={(e) => handleFileUpload(e, "passport")} />

      <UploadItem label="Passport-size Photograph" file={documents.photo}
        onUpload={(e) => handleFileUpload(e, "photo")} />

      <UploadItem label="Visa Application Form" file={documents.form}
        onUpload={(e) => handleFileUpload(e, "form")} />

      <UploadItem label="Bank Statement" file={documents.bank}
        onUpload={(e) => handleFileUpload(e, "bank")} />

      <UploadItem label="Travel Itinerary" file={documents.itinerary}
        onUpload={(e) => handleFileUpload(e, "itinerary")} />

      <UploadItem label="Cover Letter" file={documents.cover}
        onUpload={(e) => handleFileUpload(e, "cover")} />

      <UploadItem label="Employment / College Proof" file={documents.proof}
        onUpload={(e) => handleFileUpload(e, "proof")} />

      <UploadItem label="Travel Insurance (if required)" file={documents.insurance}
        onUpload={(e) => handleFileUpload(e, "insurance")} />
    </div>

    <div className="nav-btns">
      <button onClick={prevStep}>← Back</button>
      <button
        className="next-btn"
        // disabled={Object.values(documents).some(v => v === null)}
        onClick={nextStep}
      >
        Next →
      </button>
    </div>
  </div>
)}

      {/* STEP 3 */}
{step === 3 && (
  <div className="step-card">
    <h2>Step 3: Fill Visa Application Form</h2>

    <div className="form-grid">
      <Input label="Full Name (as per passport)" name="fullName" onChange={handleChange} />
      <Select label="Gender" name="gender" options={["Male", "Female", "Other"]} onChange={handleChange} />
      <Input label="Date of Birth" type="date" name="dob" onChange={handleChange} />
      <Input label="Place of Birth" name="birthPlace" onChange={handleChange} />
      <Input label="Nationality" name="nationality" onChange={handleChange} />
      <Select label="Marital Status" name="maritalStatus" options={["Single", "Married"]} onChange={handleChange} />
      <Input label="Passport Number" name="passportNumber" onChange={handleChange} />
      <Input label="Date of Issue" type="date" name="issueDate" onChange={handleChange} />
      <Input label="Date of Expiry" type="date" name="expiryDate" onChange={handleChange} />
      <Input label="Place of Issue" name="issuePlace" onChange={handleChange} />
      <Textarea label="Current Address" name="address" onChange={handleChange} />
      <Input label="Phone Number" name="phone" />
      <Input label="Email ID" name="email" />
      <Input label="Purpose of Travel" name="purpose" />
      <Input label="Country of Destination" name="destination" />
      <Input label="Intended Date of Travel" type="date" name="travelDate" />
      <Input label="Intended Date of Return" type="date" name="returnDate" />
      <Input label="Duration of Stay" name="duration" />
      <Textarea label="Place of Stay" name="stayPlace" />
      <Input label="Who will bear the expenses?" name="expenses" />
      <Input label="Means of Support" name="support" />
      <Input label="Current Occupation" name="occupation" />
      <Input label="Institution Name" name="institution" />
      <Textarea label="Institution Address" name="institutionAddress" />
      <Select label="Travelled Abroad Before?" name="traveledBefore" options={["Yes", "No"]} />
      <Select label="Previous Visa Refusal?" name="visaRefusal" options={["Yes", "No"]} />
    </div>

    <div className="nav-btns">
      <button onClick={prevStep}>← Back</button>
      <button className="next-btn" onClick={nextStep}>Next →</button>
    </div>
  </div>
)}


      {/* STEP 4 */}
{step === 4 && (
  <div className="step-card">
    <h2>Step 4: Pay Visa Fees</h2>

    <div className="payment-methods">
      {["Card", "NetBanking", "UPI", "Offline"].map(method => (
        <label key={method} className="radio-option">
          <input
            type="radio"
            name="paymentMethod"
            value={method}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          {method}
        </label>
      ))}
    </div>

    {/* CARD PAYMENT */}
    {paymentMethod === "Card" && (
      <div className="payment-box">
        <Input label="Card Number" name="cardNumber" onChange={handlePaymentChange} />
        <Input label="Expiry Date" name="expiry" placeholder="MM/YY" onChange={handlePaymentChange} />
        <Input label="CVV" name="cvv" onChange={handlePaymentChange} />
        <Input label="Cardholder Name" name="holder" onChange={handlePaymentChange} />
        <p className="warning">⚠️ Card must be internationally enabled</p>
      </div>
    )}

    {/* NET BANKING */}
    {paymentMethod === "NetBanking" && (
      <div className="payment-box">
        <Select
          label="Select Bank"
          name="bank"
          options={["SBI", "HDFC", "ICICI", "Axis", "Other"]}
          onChange={handlePaymentChange}
        />
        <p>Net banking login & OTP required</p>
      </div>
    )}

    {/* UPI */}
    {paymentMethod === "UPI" && (
      <div className="payment-box">
        <Input label="UPI ID" name="upi" onChange={handlePaymentChange} />
        <p className="warning">⚠️ Supported only for limited countries</p>
      </div>
    )}

    {/* OFFLINE */}
    {paymentMethod === "Offline" && (
      <div className="payment-box">
        <p>💵 Cash or 🧾 Demand Draft accepted at visa centers</p>
      </div>
    )}

    <hr />

    <h3>Mandatory Details</h3>

    <div className="form-grid">
      <Input label="Passport Number" name="passport" onChange={handlePaymentChange} />
      <Input label="Date of Birth" type="date" name="dob" onChange={handlePaymentChange} />
      <Input label="Email ID" name="email" onChange={handlePaymentChange} />
      <Input label="Mobile Number" name="mobile" onChange={handlePaymentChange} />
      <Input label="Visa Application Reference No." name="reference" onChange={handlePaymentChange} />
    </div>

    <p className="note">
      📄 Save payment receipt & transaction ID after payment
    </p>

    <div className="nav-btns">
      <button onClick={prevStep}>← Back</button>
      <button
        className="next-btn"
        // disabled={!paymentMethod || !paymentData.reference}
        onClick={nextStep}
      >
        Proceed →
      </button>
    </div>
  </div>
)}


      {/* STEP 5 */}
{step === 5 && (
  <div className="step-card">
    <h2>Step 5: Book Visa Appointment</h2>

    <p className="note">
      Enter the details exactly as provided in your visa application form.
    </p>

    <h3>Application Reference</h3>
    <div className="form-grid">
      <Input
        label="Visa Application Reference Number"
        name="referenceNo"
        onChange={handleAppointmentChange}
      />
    </div>

    <h3>Passport Details</h3>
    <div className="form-grid">
      <Input label="Passport Number" name="passportNo" onChange={handleAppointmentChange} />
      <Input label="Issue Date" type="date" name="issueDate" onChange={handleAppointmentChange} />
      <Input label="Expiry Date" type="date" name="expiryDate" onChange={handleAppointmentChange} />
    </div>

    <h3>Personal Verification</h3>
    <div className="form-grid">
      <Input label="Full Name (as per passport)" name="fullName" onChange={handleAppointmentChange} />
      <Input label="Date of Birth" type="date" name="dob" onChange={handleAppointmentChange} />
      <Input label="Nationality" name="nationality" onChange={handleAppointmentChange} />
    </div>

    <h3>Portal Login Credentials</h3>
    <div className="form-grid">
      <Input label="Email ID" name="email" onChange={handleAppointmentChange} />
      <Input label="Password" type="password" name="password" onChange={handleAppointmentChange} />
    </div>

    <h3>Payment Verification</h3>
    <div className="form-grid">
      <Input
        label="Visa Fee Payment Receipt / Reference"
        name="receiptNo"
        onChange={handleAppointmentChange}
      />
    </div>

    <h3>Contact Details</h3>
    <div className="form-grid">
      <Input label="Mobile Number" name="mobile" onChange={handleAppointmentChange} />
      <Input label="Email ID" name="email" onChange={handleAppointmentChange} />
    </div>

    <h3>Appointment Selection</h3>
    <div className="form-grid">
      <Select
        label="Visa Center Location"
        name="center"
        options={["Chennai", "Bangalore", "Mumbai", "Delhi", "Hyderabad"]}
        onChange={handleAppointmentChange}
      />
      <Input label="Appointment Date" type="date" name="date" onChange={handleAppointmentChange} />
      <Select
        label="Time Slot"
        name="time"
        options={["09:00 AM", "10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM"]}
        onChange={handleAppointmentChange}
      />
    </div>

    <h3>Interview Credentials (If Required)</h3>
    <div className="form-grid">
      <Input
        label="Interview / DS-160 / SEVIS ID"
        name="interviewId"
        onChange={handleAppointmentChange}
      />
    </div>

    <p className="note">
      ✔ Appointment confirmation letter & QR code will be generated after booking.
    </p>

    <div className="nav-btns">
      <button onClick={prevStep}>← Back</button>
      <button className="next-btn" onClick={nextStep}>
        Confirm Appointment →
      </button>
    </div>
  </div>
)}

{/* STEP 6 */}
{step === 6 && (
  <div className="step-card">
    <h2>Step 6: Attend Visa Appointment</h2>

    <p className="note">
      Please ensure you are fully prepared before visiting the visa center.
    </p>

    <h3>📄 Documents to Carry</h3>
    <div className="checklist">
      {[
        "All original documents",
        "Appointment confirmation letter",
        "Passport & photocopies",
        "Visa application form",
        "Payment receipt"
      ].map((item) => (
        <label key={item} className="check-item">
          <input type="checkbox" /> {item}
        </label>
      ))}
    </div>

    {/* <h3>🧠 Interview Preparation (If Applicable)</h3>
    <div className="interview-box">
      <ul>
        <li>Purpose of travel</li>
        <li>Return plan</li>
        <li>Financial capability</li>
        <li>Travel itinerary details</li>
        <li>Accommodation details</li>
      </ul>
    </div> */}

    {/* <p className="note">
      ✔ Be confident, honest, and clear while answering questions.
    </p> */}

    <div className="nav-btns">
      <button onClick={prevStep}>← Back</button>
      <button className="next-btn" onClick={nextStep}>
        Finish →
      </button>
    </div>
  </div>
)}

{/* STEP 7 */}
{step === 7 && (
  <div className="step-card">
    <h2>Step 7: Track Application Status</h2>

    <p className="note">
      Enter your Visa Application Reference Number to track status.
    </p>

    <div className="form-grid">
      <Input
        label="Visa Application ID / Reference Number"
        name="trackId"
        onChange={(e) => setTrackId(e.target.value)}
      />
    </div>

    <button
      className="next-btn"
      style={{ marginTop: "15px" }}
      onClick={() => setShowStatus(true)}
    >
      Track Status
    </button>

    {showStatus && (
      <div className="status-box">
        <h3>📌 Application Status</h3>

        <p><strong>Application ID:</strong> {trackId || "FR123456789"}</p>
        <p><strong>Current Status:</strong> Under Processing</p>

        <h4>⏳ Estimated Processing Time</h4>
        <ul>
          <li>✈️ Tourist Visa: 7 – 30 days</li>
          <li>🎓 Student Visa: 30 – 60 days</li>
          <li>💼 Work Visa: 45 – 90 days</li>
        </ul>

        <p className="note">
          ✔ Status updates will be sent to your registered email & mobile.
        </p>
      </div>
    )}

    <div className="nav-btns">
      <button onClick={prevStep}>← Back</button>
      <button className="next-btn" onClick={nextStep}>
        Finish →
      </button>
    </div>
  </div>
)}

{/* STEP 8 */}
{step === 8 && (
  <div className="step-card">
    <h2>Step 8: Passport Collection</h2>

    <p className="note">
      Once your visa decision is made, you will receive your passport as below.
    </p>

    <h3>📦 Passport Delivery Method</h3>
    <div className="delivery-box">
      <label>
        <input type="radio" name="delivery" /> Courier Delivery
      </label>
      <label>
        <input type="radio" name="delivery" /> Pickup from Visa Center
      </label>
    </div>

    <h3>🔍 Verify Visa Details</h3>
    <div className="checklist">
      {[
        "Name (as per passport)",
        "Visa validity dates",
        "Visa type & category",
        "Number of entries"
      ].map(item => (
        <label key={item} className="check-item">
          <input type="checkbox" /> {item}
        </label>
      ))}
    </div>

    {visaApproved ? (
      <div className="approval-box">
        <h3>🎉 Visa Approved</h3>
        <p>
          Congratulations! Your visa has been approved.
          You are now ready to travel ✈️
        </p>
      </div>
    ) : (
      <div className="rejection-box">
        <h3>❌ Visa Rejected</h3>
        <p>Common reasons for rejection include:</p>
        <ul>
          <li>Weak financial proof</li>
          <li>Incomplete documents</li>
          <li>Unclear travel purpose</li>
          <li>Previous visa violations</li>
          <li>Incorrect application details</li>
        </ul>
      </div>
    )}

    <div className="nav-btns">
      <button onClick={prevStep}>← Back</button>
      <button className="next-btn" onClick={nextStep}>
        Finish →
      </button>
    </div>
  </div>
)}




    </div>
  );
}


function UploadItem({ label, file, onUpload }) {
  return (
    <div className="upload-item">
      <label>{label}</label>
      <input type="file" onChange={onUpload} />
      {file && <span className="uploaded">✔ Uploaded</span>}
    </div>
  );
}

function Input({ label, type = "text", name, onChange }) {
  return (
    <div className="form-field">
      <label>{label}</label>
      <input type={type} name={name} onChange={onChange} required />
    </div>
  );
}

function Textarea({ label, name, onChange }) {
  return (
    <div className="form-field full">
      <label>{label}</label>
      <textarea name={name} rows="3" onChange={onChange} required />
    </div>
  );
}

function Select({ label, name, options, onChange }) {
  return (
    <div className="form-field">
      <label>{label}</label>
      <select name={name} onChange={onChange} required>
        <option value="">Select</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

export default ApplyVisa;

import { motion, type Variants } from "motion/react";
import { Send } from "lucide-react";
import useMotionPreference from "@hooks/useMotionPreference";
import { getSectionCopy } from "@data/sections";
import { passThroughTransform } from "@utils/animations";
import { DURATION, EASING, TEXT_SECONDARY, RED } from "@/constants/theme";
import type { FormData } from "./contactConstants";
import "./contact-form.css";

const COPY = getSectionCopy("contact").form;

interface ContactFormProps {
   // Callback ref from useContactForm: it also moves focus to the name field
   // when the form remounts after "Send another message".
   formRef: React.Ref<HTMLFormElement>;
   formData: FormData;
   isLoading: boolean;
   /** True while an EmailJS request is unsettled (it can outlive the
    *  timeout); the fields are read-only so no edit goes unsent. */
   locked?: boolean;
   isMobile: boolean;
   /** Only the email is validated in code (its pattern, then whether it can
    *  receive mail), so a field error is always about it; empty when none. */
   emailError: string;
   onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
   ) => void;
   onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const labelStyle: React.CSSProperties = {
   display: "block",
   fontSize: 12,
   fontWeight: 600,
   color: TEXT_SECONDARY,
   textTransform: "uppercase",
   letterSpacing: "0.05em",
   marginBottom: 8,
};

/* The .btn-primary stylesheet owns the hover lift. The hover label only
   drives the arrow child; Motion writes the button transform during the
   press alone, so it never overrides the CSS lift (see passThroughTransform). */
const HOVER = "hover";
const SUBMIT_TAP = { scale: 0.97 };
const ARROW_NUDGE_PX = 3;
const ARROW_TRANSITION = { duration: DURATION.quick, ease: EASING.brisk };
const arrowVariants: Variants = { [HOVER]: { x: ARROW_NUDGE_PX } };

const ContactForm = ({
   formRef,
   formData,
   isLoading,
   locked = false,
   isMobile,
   emailError,
   onChange,
   onSubmit,
}: ContactFormProps) => {
   const { reducedMotion } = useMotionPreference();
   const hover = reducedMotion || isLoading ? undefined : HOVER;
   return (
      <form
         ref={formRef}
         onSubmit={onSubmit}
         className="glass-card"
         style={{
            padding: isMobile ? "20px 18px" : "32px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
         }}
      >
         {/* Honeypot -- hidden from humans, bots fill it */}
         <div style={{ display: "none" }} aria-hidden="true">
            <label htmlFor="website-hp">Website</label>
            <input
               id="website-hp"
               type="text"
               name="website"
               tabIndex={-1}
               autoComplete="off"
            />
         </div>

         <div>
            <label htmlFor="contact-name" style={labelStyle}>
               {COPY.name}
            </label>
            {/* .form-field draws the accent underline while its input has focus */}
            <div className="form-field">
               <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder={COPY.name_placeholder}
                  value={formData.name}
                  onChange={onChange}
                  readOnly={locked}
                  autoComplete="name"
                  maxLength={100}
                  required
                  className="form-input"
               />
            </div>
         </div>

         <div>
            <label htmlFor="contact-email" style={labelStyle}>
               {COPY.email}
            </label>
            <div className="form-field">
               <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder={COPY.email_placeholder}
                  value={formData.email}
                  onChange={onChange}
                  readOnly={locked}
                  autoComplete="email"
                  maxLength={254}
                  required
                  className={`form-input${emailError ? " form-input--error" : ""}`}
                  aria-invalid={emailError ? true : undefined}
                  aria-describedby={
                     emailError ? "contact-email-error" : undefined
                  }
               />
            </div>
            {emailError && (
               <p
                  id="contact-email-error"
                  role="alert"
                  style={{
                     margin: "6px 2px 0",
                     fontSize: 12,
                     color: RED,
                  }}
               >
                  {emailError}
               </p>
            )}
         </div>

         <div>
            <label htmlFor="contact-message" style={labelStyle}>
               {COPY.message}
            </label>
            <div className="form-field">
               <textarea
                  id="contact-message"
                  name="message"
                  rows={isMobile ? 4 : 5}
                  placeholder={COPY.message_placeholder}
                  value={formData.message}
                  onChange={onChange}
                  readOnly={locked}
                  minLength={10}
                  maxLength={5000}
                  required
                  className="form-input"
                  style={{ resize: "vertical" }}
               />
            </div>
         </div>

         <motion.button
            type="submit"
            disabled={isLoading}
            className="btn-primary"
            aria-label={isLoading ? COPY.sending_label : COPY.send_label}
            aria-busy={isLoading}
            whileHover={hover}
            whileFocus={hover}
            whileTap={isLoading ? undefined : SUBMIT_TAP}
            transformTemplate={passThroughTransform}
            style={{
               width: "100%",
               display: "flex",
               alignItems: "center",
               justifyContent: "center",
               gap: 8,
               opacity: isLoading ? 0.6 : 1,
               cursor: isLoading ? "not-allowed" : "pointer",
            }}
         >
            {isLoading ? (
               <div
                  aria-hidden="true"
                  style={{
                     width: 20,
                     height: 20,
                     border: "2px solid rgb(var(--ch-white) / 0.3)",
                     borderTopColor: "rgb(var(--ch-white))",
                     borderRadius: "50%",
                     animation: `spin ${DURATION.slow}s linear infinite`,
                  }}
               />
            ) : (
               <>
                  <motion.span
                     aria-hidden="true"
                     variants={arrowVariants}
                     transition={ARROW_TRANSITION}
                     style={{ display: "inline-flex" }}
                  >
                     <Send style={{ width: 16, height: 16 }} />
                  </motion.span>
                  {COPY.send}
               </>
            )}
         </motion.button>
      </form>
   );
};

export default ContactForm;

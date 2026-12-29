import ClinicTopbar from "@/components/layout/ClinicTopbar";
import ClinicHeader from "@/components/layout/ClinicHeader";
import ScrollToTop from "@/components/features/ScrollToTop";
import "../../../styles/clinic-header.css";


export default function AugastamClinicLayout({ children }) {
  return (
    <>
    <ScrollToTop />
      <ClinicTopbar />
      <ClinicHeader />

      <main>{children}</main>
    </>
  );
}
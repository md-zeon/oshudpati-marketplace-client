import NavbarContent from "@/app/(public)/_components/navigation/NavbarContent";
import NavbarHeader from "@/app/(public)/_components/navigation/NavbarHeader";
import SiteAnnouncement from "@/app/(public)/_components/SiteAnnouncement";
import React from "react";
import NavbarFooter from "./_components/navigation/NavbarFooter";
import PublicFooter from "./_components/navigation/PublicFooter";
import MobileNavbarHeader from "./_components/navigation/MobileNavbarHeader";
import MobileNavbarFooter from "./_components/navigation/MobileNavbarFooter";
import { AppBreadcrumb } from "@/components/shared/AppBreadcrumb";
import { MedicineService } from "@/services/medicine.service";
import { Medicine } from "@/types";
import { PageTransition } from "@/components/shared/PageTransition";

export const dynamic = "force-dynamic";

const PublicLayout = async ({ children }: { children: React.ReactNode }) => {
  const medicineResponse = await MedicineService.getMedicines(
    { limit: 60, sortBy: "popular" },
    { revalidate: 120 },
  );

  const initialMedicines: Medicine[] = medicineResponse?.success
    ? medicineResponse.data
    : [];

  return (
    <>
      {/* ================= DESKTOP ================= */}
      <header>
        <SiteAnnouncement />
        <NavbarHeader />
      </header>
      <NavbarContent medicines={initialMedicines} />
      <NavbarFooter />

      {/* ================= MOBILE ================= */}
      <MobileNavbarHeader />

      {/* Main Content */}
      <main id="main-content" className="mx-auto w-full max-w-360 px-4 py-6 sm:px-6 lg:px-8">
        <AppBreadcrumb />
        <PageTransition>{children}</PageTransition>
      </main>
      <PublicFooter />
      <MobileNavbarFooter medicines={initialMedicines} />
    </>
  );
};

export default PublicLayout;

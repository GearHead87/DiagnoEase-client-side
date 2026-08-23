"use client";

import { type ReactElement } from "react";
import { usePathname } from "next/navigation";
import Main from "@/layouts/Main";
import DashboardLayout from "@/layouts/DashboardLayout";
import PrivateRoute from "@/routes/PrivateRoute";
import AdminRoute from "@/routes/AdminRoute";
import Home from "@/screens/Home/Home";
import Login from "@/screens/Login/Login";
import Register from "@/screens/Register/Register";
import Tests from "@/screens/Common/Tests/Tests";
import TestDetails from "@/screens/Common/Tests/TestDetails";
import BMICalculator from "@/screens/Common/Extra/BMICalculator";
import AboutUs from "@/screens/Common/Extra/AboutUs";
import ContactUs from "@/screens/Common/Extra/ContactUs";
import ErrorPage from "@/screens/Common/Extra/ErrorPage";
import UserProfile from "@/screens/Dashboard/User/UserProfile";
import UserAppointments from "@/screens/Dashboard/User/UserAppointments";
import UserTestResults from "@/screens/Dashboard/User/UserTestResults";
import AddATest from "@/screens/Dashboard/Admin/AddATest";
import AllTests from "@/screens/Dashboard/Admin/AllTests";
import AllReservations from "@/screens/Dashboard/Admin/AllReservations";
import TestReservations from "@/screens/Dashboard/Admin/TestReservations";
import ManageUsers from "@/screens/Dashboard/Admin/ManageUsers";
import AddBanner from "@/screens/Dashboard/Admin/AddBanner";
import AllBanners from "@/screens/Dashboard/Admin/AllBanners";
import AdminStatistics from "@/screens/Dashboard/Admin/AdminStatistics";

const publicPages: Record<string, ReactElement> = {
  "/": <Home />,
  "/login": <Login />,
  "/register": <Register />,
  "/tests": <Tests />,
  "/bmi-calculator": <BMICalculator />,
  "/about-us": <AboutUs />,
  "/contact-us": <ContactUs />,
};

const userPages: Record<string, ReactElement> = {
  "/dashboard": <UserProfile />,
  "/dashboard/user-profile": <UserProfile />,
  "/dashboard/user-appointments": <UserAppointments />,
  "/dashboard/user-test-results": <UserTestResults />,
};

const adminPages: Record<string, ReactElement> = {
  "/dashboard/manage-users": <ManageUsers />,
  "/dashboard/add-a-test": <AddATest />,
  "/dashboard/all-tests": <AllTests />,
  "/dashboard/all-reservations": <AllReservations />,
  "/dashboard/add-banner": <AddBanner />,
  "/dashboard/all-banners": <AllBanners />,
  "/dashboard/statistics": <AdminStatistics />,
};

export default function RoutePage() {
  const pathname = usePathname();
  let page: ReactElement;
  let isDashboard = false;

  if (/^\/test\/[^/]+$/.test(pathname)) {
    page = (
      <PrivateRoute>
        <TestDetails />
      </PrivateRoute>
    );
  } else if (/^\/dashboard\/all-reservations\/[^/]+$/.test(pathname)) {
    isDashboard = true;
    page = (
      <PrivateRoute>
        <AdminRoute>
          <TestReservations />
        </AdminRoute>
      </PrivateRoute>
    );
  } else if (adminPages[pathname]) {
    isDashboard = true;
    page = (
      <PrivateRoute>
        <AdminRoute>{adminPages[pathname]}</AdminRoute>
      </PrivateRoute>
    );
  } else if (userPages[pathname]) {
    isDashboard = true;
    page = <PrivateRoute>{userPages[pathname]}</PrivateRoute>;
  } else if (publicPages[pathname]) {
    page = publicPages[pathname];
  } else {
    page = <ErrorPage />;
  }

  return isDashboard ? (
    <DashboardLayout>{page}</DashboardLayout>
  ) : (
    <Main>{page}</Main>
  );
}

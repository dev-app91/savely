import type { Metadata } from "next";
import { AuthCard } from "@/components/auth-card";
import { safeRedirectPath } from "@/lib/utils";

export const metadata: Metadata = { title: "Connexion" };

export default function LoginPage({ searchParams }: { searchParams: { next?: string; error?: string } }) {
  return <AuthCard mode="login" next={safeRedirectPath(searchParams.next)} initialError={searchParams.error} />;
}

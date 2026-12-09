import { redirect } from "next/navigation";

// The website is not built yet. Until then the root shows the design system.
export default function Home() {
  redirect("/system");
}

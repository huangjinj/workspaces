import { redirect } from "next/navigation";

export default function Page() {
  // Redirect to default locale root handled by the i18n-aware route
  redirect('/en-US');
}

import { notFound } from "next/navigation";

export default function ExperiencesRemoved() {
  // Return a 404 so this route is effectively removed from the site
  notFound();
}
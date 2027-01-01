import type { Metadata } from "next";
import { metadata as studioMetadata, NextStudio } from "next-sanity/studio";
import { connection } from "next/server";
import { Suspense } from "react";
import { projectId } from "@/sanity/env";
import config from "../../../../sanity.config";
import { ConnectSanity } from "../ConnectSanity";

export { viewport } from "next-sanity/studio";
export const metadata: Metadata = { ...studioMetadata, title: "Admin" };

/** The inherited share-image tags depend on the address of this catch-all route, so Next wants the page marked as dynamic. */
async function Dynamic() {
  await connection();
  return null;
}

/** The admin. Sanity handles its own sign-in: only people invited to the project can open or change anything. */
export default function StudioPage() {
  return (
    <>
      {projectId ? <NextStudio config={config} /> : <ConnectSanity />}
      <Suspense>
        <Dynamic />
      </Suspense>
    </>
  );
}

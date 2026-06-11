import { RunUploadForm } from "@/components/run-upload-form";

export default function NewRunPage() {
  return (
    <main className="mx-auto max-w-3xl p-8 space-y-6">
      <header>
        <h1 className="text-2xl font-bold">New validation run</h1>
        <p className="text-sm text-muted-foreground">
          Upload an ERP export — every invoice is checked field by field against
          the PINT-AE rule set and UAE VAT rules. Results are instant.
        </p>
      </header>
      <RunUploadForm />
    </main>
  );
}
